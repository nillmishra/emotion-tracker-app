const express = require('express');
const router = express.Router();
const geminiService = require('../services/geminiService'); // add this line early

// Quick ping (no auth) to confirm Gemini returns text
router.get('/ping', async (req, res) => {
  try {
    const r = await geminiService.getChatResponse('Reply with "PONG from MindfulBot" only.', []);
    res.json({ success: !r.error, ...r });
  } catch (e) {
    res.status(500).json({ success: false, message: e?.message || 'Ping failed' });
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

router.use(protect);

// Validate that handlers are functions (helps catch typos during dev)
if (
  [sendMessage, getConversations, getConversation, deleteConversation, generateSummary]
    .some(fn => typeof fn !== 'function')
) {
  throw new Error('One or more chat controller functions are undefined. Check chatController exports.');
}

router.post('/message', sendMessage);
router.get('/conversations', getConversations);
router.get('/conversation/:id', getConversation);
router.delete('/conversation/:id', deleteConversation);
router.post('/conversation/:id/summary', generateSummary);

module.exports = router;