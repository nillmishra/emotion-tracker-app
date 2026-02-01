// server/src/routes/chat.js
const express = require('express');
const router = express.Router();
const geminiService = require('../services/geminiService');

// Status endpoint (no auth)
router.get('/status', (req, res) => {
  const status = geminiService.getStatus();
  res.json({ success: true, ...status });
});

// Test endpoint (no auth)
router.get('/ping', async (req, res) => {
  try {
    const response = await geminiService.getChatResponse('Say PONG', []);
    res.json({ success: true, message: response.message, model: response.model });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

const { protect } = require('../middleware/auth');
const {
  sendMessage,
  getConversations,
  getConversation,
  deleteConversation,
  generateSummary
} = require('../controllers/chatController');

// Protected routes
router.use(protect);
router.post('/message', sendMessage);
router.get('/conversations', getConversations);
router.get('/conversation/:id', getConversation);
router.delete('/conversation/:id', deleteConversation);
router.post('/conversation/:id/summary', generateSummary);

module.exports = router;