const mongoose = require('mongoose');

const moodEntrySchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
    index: true
  },
  mood: {
    type: Number,
    required: true,
    min: 1,
    max: 10
  },
  emotions: [{
    type: String,
    enum: [
      'happy', 'sad', 'anxious', 'stressed', 'angry', 
      'excited', 'calm', 'frustrated', 'hopeful', 'lonely',
      'grateful', 'overwhelmed', 'content', 'worried', 'peaceful'
    ]
  }],
  notes: {
    type: String,
    maxlength: 2000
  },
  sleepHours: {
    type: Number,
    min: 0,
    max: 24
  },
  energyLevel: {
    type: Number,
    min: 1,
    max: 10
  },
  activities: [String],
  triggers: [String],
  date: {
    type: Date,
    default: Date.now
  }
}, {
  timestamps: true
});

// Index for efficient queries
moodEntrySchema.index({ userId: 1, date: -1 });
moodEntrySchema.index({ userId: 1, mood: 1 });

// Virtual for mood label
moodEntrySchema.virtual('moodLabel').get(function() {
  if (this.mood <= 2) return 'Very Low';
  if (this.mood <= 4) return 'Low';
  if (this.mood <= 6) return 'Moderate';
  if (this.mood <= 8) return 'Good';
  return 'Excellent';
});

module.exports = mongoose.model('MoodEntry', moodEntrySchema);