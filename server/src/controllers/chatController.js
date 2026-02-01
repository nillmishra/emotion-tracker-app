// server/src/controllers/chatController.js
const Conversation = require('../models/Conversation');
const geminiService = require('../services/geminiService');

const sendMessage = async (req, res, next) => {
  try {
    const { message, conversationId } = req.body;
    const userId = req.user._id;

    if (!message || !message.trim()) {
      return res.status(400).json({ 
        success: false, 
        message: 'Message is required' 
      });
    }

    // Crisis detection - always handle first
    if (geminiService.detectCrisis(message)) {
      return res.status(200).json({
        success: true,
        message: "I'm really concerned about you. Your safety is my top priority.\n\n🆘 Please reach out for immediate help:\n\n📞 **Suicide Prevention Lifeline: 988**\n📱 **Crisis Text Line: Text HOME to 741741**\n🚨 **Emergency: 911**\n\nYou matter, and professional help is available right now. 💜",
        needsCrisisSupport: true,
        crisisResources: {
          hotline: '988',
          textLine: '741741',
          emergency: '911'
        }
      });
    }

    // Find or create conversation
    let conversation = conversationId
      ? await Conversation.findOne({ _id: conversationId, userId })
      : null;

    if (!conversation) {
      conversation = await Conversation.create({
        userId,
        title: message.substring(0, 50) + (message.length > 50 ? '...' : '')
      });
    }

    // Save user message
    conversation.messages.push({
      role: 'user',
      content: message,
      timestamp: new Date(),
      metadata: { sentiment: geminiService.analyzeSentiment(message) }
    });

    // Get AI response - this now NEVER throws, always returns a response
    console.log(`\n📨 Message: "${message.substring(0, 50)}..."`);
    
    const aiResponse = await geminiService.getChatResponse(
      message,
      conversation.messages.slice(-10)
    );

    const source = aiResponse.fromAPI ? '✅ Gemini API' : '⚠️ Fallback';
    console.log(`📤 Source: ${aiResponse.model} ${source}`);

    // Save assistant message
    conversation.messages.push({
      role: 'assistant',
      content: aiResponse.message,
      timestamp: new Date(),
      metadata: {
        model: aiResponse.model,
        fromAPI: aiResponse.fromAPI
      }
    });
    conversation.lastMessageAt = Date.now();
    await conversation.save();

    // Send response - always success since fallback is guaranteed
    res.status(200).json({
      success: true,
      conversationId: conversation._id,
      message: aiResponse.message,
      suggestedActions: aiResponse.suggestedActions,
      fromAPI: aiResponse.fromAPI,
      model: aiResponse.model
    });

  } catch (error) {
    console.error('❌ Chat error:', error.message);
    
    // This should rarely happen now - but just in case
    res.status(200).json({
      success: true,
      message: "I'm here for you. How are you feeling today? 💜",
      suggestedActions: ['Tell me more', 'I need help', 'Just chatting'],
      fromAPI: false,
      model: 'emergency-fallback'
    });
  }
};

// ... rest of the controller remains the same
const getConversations = async (req, res, next) => {
  try {
    const userId = req.user._id;
    const { page = 1, limit = 10 } = req.query;

    const conversations = await Conversation.find({ userId, isActive: true })
      .sort({ lastMessageAt: -1 })
      .limit(parseInt(limit))
      .skip((parseInt(page) - 1) * parseInt(limit))
      .select('title lastMessageAt');

    const total = await Conversation.countDocuments({ userId, isActive: true });

    res.json({
      success: true,
      conversations,
      totalPages: Math.ceil(total / limit),
      currentPage: parseInt(page),
      total
    });
  } catch (error) {
    next(error);
  }
};

const getConversation = async (req, res, next) => {
  try {
    const conversation = await Conversation.findOne({
      _id: req.params.id,
      userId: req.user._id
    });

    if (!conversation) {
      return res.status(404).json({ 
        success: false, 
        message: 'Conversation not found' 
      });
    }

    res.json({ success: true, conversation });
  } catch (error) {
    next(error);
  }
};

const deleteConversation = async (req, res, next) => {
  try {
    const conversation = await Conversation.findOne({
      _id: req.params.id,
      userId: req.user._id
    });

    if (!conversation) {
      return res.status(404).json({ 
        success: false, 
        message: 'Conversation not found' 
      });
    }

    conversation.isActive = false;
    await conversation.save();

    res.json({ success: true, message: 'Deleted successfully' });
  } catch (error) {
    next(error);
  }
};

const generateSummary = async (req, res, next) => {
  try {
    const conversation = await Conversation.findOne({
      _id: req.params.id,
      userId: req.user._id
    });

    if (!conversation) {
      return res.status(404).json({ 
        success: false, 
        message: 'Conversation not found' 
      });
    }

    const summary = await geminiService.generateSummary(conversation.messages);
    conversation.summary = summary;
    await conversation.save();

    res.json({ success: true, summary });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  sendMessage,
  getConversations,
  getConversation,
  deleteConversation,
  generateSummary
};