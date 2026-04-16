const mongoose = require('mongoose');

const badgeSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Please add a badge name'],
    unique: true,
    trim: true
  },
  description: {
    type: String,
    required: [true, 'Please add a description']
  },
  icon: {
    type: String,
    default: '🏅'
  },
  category: {
    type: String,
    enum: ['quiz', 'challenge', 'points', 'streak', 'special'],
    default: 'special'
  },
  criteria: {
    type: String,
    required: true
  },
  requirement: {
    type: {
      type: String,
      enum: ['points', 'quizzes', 'challenges', 'streak'],
      default: 'points'
    },
    value: {
      type: Number,
      default: 0
    }
  },
  rarity: {
    type: String,
    enum: ['common', 'uncommon', 'rare', 'epic', 'legendary'],
    default: 'common'
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Badge', badgeSchema);
