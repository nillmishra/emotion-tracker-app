const MoodEntry = require('../models/MoodEntry');

// @desc    Create mood entry
// @route   POST /api/mood/entry
// @access  Private
exports.createMoodEntry = async (req, res, next) => {
  try {
    const moodEntry = await MoodEntry.create({
      userId: req.user._id,
      ...req.body
    });

    res.status(201).json({
      success: true,
      moodEntry
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get mood entries
// @route   GET /api/mood/entries
// @access  Private
exports.getMoodEntries = async (req, res, next) => {
  try {
    const { startDate, endDate, limit = 30 } = req.query;
    
    const query = { userId: req.user._id };
    
    if (startDate && endDate) {
      query.date = {
        $gte: new Date(startDate),
        $lte: new Date(endDate)
      };
    }

    const moodEntries = await MoodEntry.find(query)
      .sort({ date: -1 })
      .limit(parseInt(limit));

    res.status(200).json({
      success: true,
      count: moodEntries.length,
      moodEntries
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get mood analytics
// @route   GET /api/mood/analytics
// @access  Private
exports.getMoodAnalytics = async (req, res, next) => {
  try {
    const { period = '30' } = req.query;
    const days = parseInt(period);
    
    const startDate = new Date();
    startDate.setDate(startDate.getDate() - days);

    const moodEntries = await MoodEntry.find({
      userId: req.user._id,
      date: { $gte: startDate }
    }).sort({ date: 1 });

    // Calculate analytics
    const analytics = {
      averageMood: 0,
      moodTrend: [],
      topEmotions: {},
      insights: []
    };

    if (moodEntries.length > 0) {
      // Average mood
      const totalMood = moodEntries.reduce((sum, entry) => sum + entry.mood, 0);
      analytics.averageMood = (totalMood / moodEntries.length).toFixed(1);

      // Mood trend (last 7 days)
      analytics.moodTrend = moodEntries.slice(-7).map(entry => ({
        date: entry.date,
        mood: entry.mood
      }));

      // Top emotions
      moodEntries.forEach(entry => {
        entry.emotions.forEach(emotion => {
          analytics.topEmotions[emotion] = (analytics.topEmotions[emotion] || 0) + 1;
        });
      });

      // Generate insights
      if (analytics.averageMood < 5) {
        analytics.insights.push({
          type: 'warning',
          message: 'Your average mood has been below 5. Consider talking to a professional.'
        });
      }

      const recentMoods = moodEntries.slice(-7).map(e => e.mood);
      const recentAverage = recentMoods.reduce((a, b) => a + b, 0) / recentMoods.length;
      
      if (recentAverage > parseFloat(analytics.averageMood)) {
        analytics.insights.push({
          type: 'positive',
          message: 'Your mood has been improving recently! Keep it up!'
        });
      }
    }

    res.status(200).json({
      success: true,
      analytics
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Update mood entry
// @route   PUT /api/mood/entry/:id
// @access  Private
exports.updateMoodEntry = async (req, res, next) => {
  try {
    const moodEntry = await MoodEntry.findOneAndUpdate(
      { _id: req.params.id, userId: req.user._id },
      req.body,
      { new: true, runValidators: true }
    );

    if (!moodEntry) {
      return res.status(404).json({
        success: false,
        message: 'Mood entry not found'
      });
    }

    res.status(200).json({
      success: true,
      moodEntry
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Delete mood entry
// @route   DELETE /api/mood/entry/:id
// @access  Private
exports.deleteMoodEntry = async (req, res, next) => {
  try {
    const moodEntry = await MoodEntry.findOneAndDelete({
      _id: req.params.id,
      userId: req.user._id
    });

    if (!moodEntry) {
      return res.status(404).json({
        success: false,
        message: 'Mood entry not found'
      });
    }

    res.status(200).json({
      success: true,
      message: 'Mood entry deleted successfully'
    });
  } catch (error) {
    next(error);
  }
};