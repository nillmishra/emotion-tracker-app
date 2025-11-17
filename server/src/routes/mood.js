const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/auth');
const {
  createMoodEntry,
  getMoodEntries,
  getMoodAnalytics,
  updateMoodEntry,
  deleteMoodEntry
} = require('../controllers/moodController');

router.use(protect);

router.post('/entry', createMoodEntry);
router.get('/entries', getMoodEntries);
router.get('/analytics', getMoodAnalytics);
router.put('/entry/:id', updateMoodEntry);
router.delete('/entry/:id', deleteMoodEntry);

module.exports = router;