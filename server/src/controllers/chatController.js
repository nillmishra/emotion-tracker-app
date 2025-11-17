// server/src/controllers/chatController.js
const Conversation = require('../models/Conversation');
const geminiService = require('../services/geminiService');

// Send message to AI
const sendMessage = async (req, res, next) => {
  try {
    const { message, conversationId } = req.body;
    const userId = req.user._id;

    if (!message || !message.trim()) {
      return res.status(400).json({ success: false, message: 'Message is required' });
    }

    // Crisis detection
    if (geminiService.detectCrisis(message)) {
      return res.status(200).json({
        success: true,
        message: "I'm really concerned about you. Your safety is my top priority. Please reach out for immediate help.",
        needsCrisisSupport: true,
        crisisResources: {
          hotline: process.env.EMERGENCY_HOTLINE || '988',
          textLine: process.env.EMERGENCY_TEXT || '741741',
          emergency: '911'
        }
      });
    }

    // Find or create conversation
    let conversation = null;
    if (conversationId) {
      conversation = await Conversation.findOne({ _id: conversationId, userId });
    }
    if (!conversation) {
      conversation = await Conversation.create({
        userId,
        title: message.substring(0, 50) + (message.length > 50 ? '...' : '')
      });
    }

    // Save user message
    const sentiment = geminiService.analyzeSentiment(message);
    conversation.messages.push({
      role: 'user',
      content: message,
      timestamp: new Date(),
      metadata: { sentiment, crisisDetected: false }
    });

    // Get Gemini response
    const aiResponse = await geminiService.getChatResponse(
      message,
      conversation.messages.slice(-10)
    );

    if (aiResponse.error) {
      await conversation.save();
      return res.status(502).json({
        success: false,
        message: aiResponse.message,
        error: true
      });
    }

    // Save assistant message
    conversation.messages.push({
      role: 'assistant',
      content: aiResponse.message,
      timestamp: new Date()
    });
    conversation.lastMessageAt = Date.now();
    await conversation.save();

    res.status(200).json({
      success: true,
      conversationId: conversation._id,
      message: aiResponse.message,
      suggestedActions: aiResponse.suggestedActions || [],
      needsCrisisSupport: false
    });
  } catch (err) {
    console.error('Chat sendMessage error:', err);
    next(err);
  }
};

// Get user conversations
const getConversations = async (req, res, next) => {
  try {
    const userId = req.user._id;
    const { page = 1, limit = 10 } = req.query;

    const conversations = await Conversation.find({ userId, isActive: true })
      .sort({ lastMessageAt: -1 })
      .limit(parseInt(limit))
      .skip((parseInt(page) - 1) * parseInt(limit))
      .select('title lastMessageAt summary tags');

    const count = await Conversation.countDocuments({ userId, isActive: true });

    res.status(200).json({
      success: true,
      conversations,
      totalPages: Math.ceil(count / limit),
      currentPage: parseInt(page),
      total: count
    });
  } catch (err) {
    next(err);
  }
};

// Get single conversation
const getConversation = async (req, res, next) => {
  try {
    const conversation = await Conversation.findOne({
      _id: req.params.id,
      userId: req.user._id
    });

    if (!conversation) {
      return res.status(404).json({ success: false, message: 'Conversation not found' });
    }

    res.status(200).json({ success: true, conversation });
  } catch (err) {
    next(err);
  }
};

// Delete conversation (soft delete)
const deleteConversation = async (req, res, next) => {
  try {
    const conversation = await Conversation.findOne({
      _id: req.params.id,
      userId: req.user._id
    });

    if (!conversation) {
      return res.status(404).json({ success: false, message: 'Conversation not found' });
    }

    conversation.isActive = false;
    await conversation.save();

    res.status(200).json({ success: true, message: 'Conversation deleted successfully' });
  } catch (err) {
    next(err);
  }
};

// Generate summary (optional)
const generateSummary = async (req, res, next) => {
  try {
    const conversation = await Conversation.findOne({
      _id: req.params.id,
      userId: req.user._id
    });

    if (!conversation) {
      return res.status(404).json({ success: false, message: 'Conversation not found' });
    }

    const summary = await geminiService.generateSummary(conversation.messages);
    conversation.summary = summary;
    await conversation.save();

    res.status(200).json({ success: true, summary });
  } catch (err) {
    next(err);
  }
};

module.exports = {
  sendMessage,
  getConversations,
  getConversation,
  deleteConversation,
  generateSummary
};