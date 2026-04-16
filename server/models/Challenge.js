const mongoose = require('mongoose');

const challengeSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Please add a challenge title'],
    trim: true
  },
  description: {
    type: String,
    required: [true, 'Please add a description']
  },
  category: {
    type: String,
    required: true,
    enum: ['water', 'waste', 'energy', 'biodiversity', 'climate', 'living']
  },
  type: {
    type: String,
    enum: ['daily', 'weekly', 'monthly'],
    default: 'weekly'
  },
  points: {
    type: Number,
    required: true,
    default: 30
  },
  icon: {
    type: String,
    default: '🌱'
  },
  impact: {
    type: String,
    default: ''
  },
  instructions: [{
    type: String
  }],
  participants: [{
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    },
    status: {
      type: String,
      enum: ['joined', 'completed'],
      default: 'joined'
    },
    joinedAt: {
      type: Date,
      default: Date.now
    },
    completedAt: Date
  }],
  startDate: {
    type: Date,
    default: Date.now
  },
  endDate: {
    type: Date,
    default: () => new Date(+new Date() + 30 * 24 * 60 * 60 * 1000) // 30 days from now
  },
  isActive: {
    type: Boolean,
    default: true
  },
  createdBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Challenge', challengeSchema);
