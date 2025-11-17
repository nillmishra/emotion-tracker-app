const MoodEntry = require('../models/MoodEntry');
const Conversation = require('../models/Conversation');

class AnalyticsService {
  // Get user activity summary
  async getUserActivitySummary(userId) {
    try {
      const thirtyDaysAgo = new Date();
      thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);

      // Mood entries count
      const moodEntriesCount = await MoodEntry.countDocuments({
        userId,
        createdAt: { $gte: thirtyDaysAgo }
      });

      // Chat sessions count
      const chatSessionsCount = await Conversation.countDocuments({
        userId,
        createdAt: { $gte: thirtyDaysAgo }
      });

      // Average mood
      const moodStats = await MoodEntry.aggregate([
        { $match: { userId, createdAt: { $gte: thirtyDaysAgo } } },
        {
          $group: {
            _id: null,
            avgMood: { $avg: '$mood' },
            minMood: { $min: '$mood' },
            maxMood: { $max: '$mood' }
          }
        }
      ]);

      // Streak calculation
      const streak = await this.calculateStreak(userId);

      return {
        moodEntriesCount,
        chatSessionsCount,
        streak,
        averageMood: moodStats[0]?.avgMood.toFixed(1) || 0,
        moodRange: {
          min: moodStats[0]?.minMood || 0,
          max: moodStats[0]?.maxMood || 0
        }
      };
    } catch (error) {
      console.error('Analytics error:', error);
      throw error;
    }
  }

  // Calculate mood entry streak
  async calculateStreak(userId) {
    try {
      const entries = await MoodEntry.find({ userId })
        .sort({ date: -1 })
        .select('date');

      if (entries.length === 0) return 0;

      let streak = 1;
      const today = new Date();
      today.setHours(0, 0, 0, 0);

      for (let i = 0; i < entries.length - 1; i++) {
        const currentDate = new Date(entries[i].date);
        currentDate.setHours(0, 0, 0, 0);
        
        const nextDate = new Date(entries[i + 1].date);
        nextDate.setHours(0, 0, 0, 0);
        
        const diffTime = currentDate - nextDate;
        const diffDays = diffTime / (1000 * 60 * 60 * 24);

        if (diffDays === 1) {
          streak++;
        } else {
          break;
        }
      }

      return streak;
    } catch (error) {
      console.error('Streak calculation error:', error);
      return 0;
    }
  }

  // Get mood insights
  async getMoodInsights(userId, days = 30) {
    try {
      const startDate = new Date();
      startDate.setDate(startDate.getDate() - days);

      const entries = await MoodEntry.find({
        userId,
        date: { $gte: startDate }
      }).sort({ date: 1 });

      const insights = {
        trend: 'stable',
        averageMood: 0,
        mostCommonEmotion: null,
        recommendation: ''
      };

      if (entries.length === 0) {
        insights.recommendation = 'Start tracking your mood daily to gain insights.';
        return insights;
      }

      // Calculate average
      const totalMood = entries.reduce((sum, entry) => sum + entry.mood, 0);
      insights.averageMood = (totalMood / entries.length).toFixed(1);

      // Determine trend
      const recentEntries = entries.slice(-7);
      const olderEntries = entries.slice(0, 7);
      
      if (recentEntries.length > 0 && olderEntries.length > 0) {
        const recentAvg = recentEntries.reduce((sum, e) => sum + e.mood, 0) / recentEntries.length;
        const olderAvg = olderEntries.reduce((sum, e) => sum + e.mood, 0) / olderEntries.length;
        
        if (recentAvg > olderAvg + 0.5) insights.trend = 'improving';
        else if (recentAvg < olderAvg - 0.5) insights.trend = 'declining';
      }

      // Most common emotion
      const emotionCounts = {};
      entries.forEach(entry => {
        entry.emotions.forEach(emotion => {
          emotionCounts[emotion] = (emotionCounts[emotion] || 0) + 1;
        });
      });

      insights.mostCommonEmotion = Object.keys(emotionCounts).reduce((a, b) => 
        emotionCounts[a] > emotionCounts[b] ? a : b, null
      );

      // Generate recommendation
      if (insights.averageMood < 5) {
        insights.recommendation = 'Your mood has been below average. Consider talking to a mental health professional.';
      } else if (insights.trend === 'declining') {
        insights.recommendation = 'Your mood seems to be declining. Try stress-relief exercises or reach out for support.';
      } else if (insights.trend === 'improving') {
        insights.recommendation = 'Great! Your mood is improving. Keep up with your positive habits.';
      } else {
        insights.recommendation = 'Your mood is stable. Continue with your daily mood tracking.';
      }

      return insights;
    } catch (error) {
      console.error('Mood insights error:', error);
      throw error;
    }
  }
}

module.exports = new AnalyticsService();