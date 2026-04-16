const express = require('express');
const router = express.Router();
const Challenge = require('../models/Challenge');
const User = require('../models/User');
const Badge = require('../models/Badge');
const { protect, teacherOnly } = require('../middleware/auth');

// @route   GET /api/challenges
// @desc    Get all active challenges
// @access  Private
router.get('/', protect, async (req, res) => {
  try {
    const { category, type } = req.query;
    let filter = { isActive: true };
    
    if (category) filter.category = category;
    if (type) filter.type = type;

    const challenges = await Challenge.find(filter)
      .sort({ createdAt: -1 });

    // Add participation status for current user
    const challengesWithStatus = challenges.map(challenge => {
      const participation = challenge.participants.find(
        p => p.user.toString() === req.user._id.toString()
      );
      return {
        ...challenge.toObject(),
        participantCount: challenge.participants.length,
        userStatus: participation ? participation.status : null,
        participants: undefined // don't send full participant list
      };
    });

    res.json(challengesWithStatus);
  } catch (error) {
    console.error('Get challenges error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   GET /api/challenges/:id
// @desc    Get single challenge
// @access  Private
router.get('/:id', protect, async (req, res) => {
  try {
    const challenge = await Challenge.findById(req.params.id);
    if (!challenge) {
      return res.status(404).json({ message: 'Challenge not found' });
    }

    const participation = challenge.participants.find(
      p => p.user.toString() === req.user._id.toString()
    );

    res.json({
      ...challenge.toObject(),
      participantCount: challenge.participants.length,
      userStatus: participation ? participation.status : null,
      participants: undefined
    });
  } catch (error) {
    console.error('Get challenge error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   POST /api/challenges/:id/join
// @desc    Join a challenge
// @access  Private
router.post('/:id/join', protect, async (req, res) => {
  try {
    const challenge = await Challenge.findById(req.params.id);
    
    if (!challenge) {
      return res.status(404).json({ message: 'Challenge not found' });
    }

    if (!challenge.isActive) {
      return res.status(400).json({ message: 'This challenge is no longer active' });
    }

    // Check if already joined
    const alreadyJoined = challenge.participants.find(
      p => p.user.toString() === req.user._id.toString()
    );

    if (alreadyJoined) {
      return res.status(400).json({ message: 'You have already joined this challenge' });
    }

    challenge.participants.push({ user: req.user._id });
    await challenge.save();

    res.json({
      message: 'Successfully joined the challenge!',
      participantCount: challenge.participants.length
    });
  } catch (error) {
    console.error('Join challenge error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   POST /api/challenges/:id/complete
// @desc    Mark challenge as completed
// @access  Private
router.post('/:id/complete', protect, async (req, res) => {
  try {
    const challenge = await Challenge.findById(req.params.id);
    
    if (!challenge) {
      return res.status(404).json({ message: 'Challenge not found' });
    }

    const participation = challenge.participants.find(
      p => p.user.toString() === req.user._id.toString()
    );

    if (!participation) {
      return res.status(400).json({ message: 'You must join the challenge first' });
    }

    if (participation.status === 'completed') {
      return res.status(400).json({ message: 'You have already completed this challenge' });
    }

    // Update participation status
    participation.status = 'completed';
    participation.completedAt = Date.now();
    await challenge.save();

    // Award eco-points to user
    const user = await User.findById(req.user._id);
    user.ecoPoints += challenge.points;
    user.calculateLevel();
    user.completedChallenges.push({
      challenge: challenge._id,
      pointsEarned: challenge.points
    });

    // Check for new badges
    const newBadges = await checkAndAwardBadges(user);
    await user.save({ validateBeforeSave: false });

    res.json({
      message: 'Challenge completed! Great work! 🌱',
      pointsEarned: challenge.points,
      totalEcoPoints: user.ecoPoints,
      newLevel: user.level,
      newBadges
    });
  } catch (error) {
    console.error('Complete challenge error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   POST /api/challenges
// @desc    Create a challenge (teachers only)
// @access  Private/Teacher
router.post('/', protect, teacherOnly, async (req, res) => {
  try {
    const challenge = await Challenge.create({
      ...req.body,
      createdBy: req.user._id
    });
    res.status(201).json(challenge);
  } catch (error) {
    console.error('Create challenge error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Helper: Check and award badges
async function checkAndAwardBadges(user) {
  const allBadges = await Badge.find();
  const earnedBadgeIds = user.badges.map(b => b.badge.toString());
  const newBadges = [];

  for (const badge of allBadges) {
    if (earnedBadgeIds.includes(badge._id.toString())) continue;

    let earned = false;
    switch (badge.requirement.type) {
      case 'points':
        earned = user.ecoPoints >= badge.requirement.value;
        break;
      case 'quizzes':
        earned = user.completedQuizzes.length >= badge.requirement.value;
        break;
      case 'challenges':
        earned = user.completedChallenges.length >= badge.requirement.value;
        break;
      case 'streak':
        earned = user.streak >= badge.requirement.value;
        break;
    }

    if (earned) {
      user.badges.push({ badge: badge._id });
      newBadges.push(badge);
    }
  }

  return newBadges;
}

module.exports = router;
