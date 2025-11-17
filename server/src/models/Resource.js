const mongoose = require('mongoose');

const resourceSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true
  },
  description: {
    type: String,
    required: true
  },
  category: {
    type: String,
    required: true,
    enum: [
      'article', 'video', 'exercise', 'meditation', 
      'breathing', 'crisis', 'professional'
    ]
  },
  type: {
    type: String,
    enum: ['free', 'paid'],
    default: 'free'
  },
  tags: [String],
  content: {
    url: String,
    duration: String,
    difficulty: {
      type: String,
      enum: ['beginner', 'intermediate', 'advanced']
    },
    instructions: [String]
  },
  targetAudience: [{
    type: String,
    enum: ['anxiety', 'depression', 'stress', 'general']
  }],
  rating: {
    average: { type: Number, default: 0 },
    count: { type: Number, default: 0 }
  },
  isActive: {
    type: Boolean,
    default: true
  },
  emergencyResource: {
    type: Boolean,
    default: false
  }
}, {
  timestamps: true
});

resourceSchema.index({ category: 1, isActive: 1 });
resourceSchema.index({ tags: 1 });

module.exports = mongoose.model('Resource', resourceSchema);