const express = require('express');
const router = express.Router();
const { listSupportedModels } = require('../config/gemini');
const geminiService = require('../services/geminiService');

router.get('/models', async (req, res) => {
  try {
    const models = await listSupportedModels();
    res.json({ success: true, models });
  } catch (e) {
    res.status(500).json({ success: false, message: e?.message || 'Failed to list models' });
  }
});

router.get('/test', async (req, res) => {
  try {
    const prompt = (req.query.prompt || 'Say: MindfulBot OK in one short sentence.').toString();
    const result = await geminiService.getChatResponse(prompt, []);
    res.json({ success: true, ...result });
  } catch (e) {
    res.status(500).json({ success: false, message: e?.message || 'Gemini test failed' });
  }
});

module.exports = router;