const express = require('express');
const router = express.Router();
const User = require('../models/User');
const Badge = require('../models/Badge');
const { protect } = require('../middleware/auth');

// @route   GET /api/users/profile
// @desc    Get detailed user profile
// @access  Private
router.get('/profile', protect, async (req, res) => {
  try {
    const user = await User.findById(req.user._id)
      .populate('badges.badge')
      .populate('completedQuizzes.quiz', 'title category icon points')
      .populate('completedChallenges.challenge', 'title category icon points');

    // Calculate stats
    const stats = {
      totalQuizzes: user.completedQuizzes.length,
      totalChallenges: user.completedChallenges.length,
      totalBadges: user.badges.length,
      averageQuizScore: user.completedQuizzes.length > 0
        ? Math.round(user.completedQuizzes.reduce((sum, q) => sum + q.score, 0) / user.completedQuizzes.length)
        : 0,
      pointsFromQuizzes: user.completedQuizzes.reduce((sum, q) => sum + q.pointsEarned, 0),
      pointsFromChallenges: user.completedChallenges.reduce((sum, q) => sum + q.pointsEarned, 0),
      nextLevelPoints: (user.level * 100) - user.ecoPoints,
      levelProgress: ((user.ecoPoints % 100) / 100) * 100
    };

    res.json({
      user,
      stats
    });
  } catch (error) {
    console.error('Profile error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   GET /api/users/badges
// @desc    Get all badges with earn status
// @access  Private
router.get('/badges', protect, async (req, res) => {
  try {
    const allBadges = await Badge.find().sort({ rarity: 1 });
    const user = await User.findById(req.user._id);
    const earnedBadgeIds = user.badges.map(b => b.badge.toString());

    const badgesWithStatus = allBadges.map(badge => ({
      ...badge.toObject(),
      isEarned: earnedBadgeIds.includes(badge._id.toString()),
      earnedAt: user.badges.find(b => b.badge.toString() === badge._id.toString())?.earnedAt
    }));

    res.json(badgesWithStatus);
  } catch (error) {
    console.error('Badges error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   GET /api/users/stats
// @desc    Get user statistics
// @access  Private
router.get('/stats', protect, async (req, res) => {
  try {
    const user = await User.findById(req.user._id)
      .populate('completedQuizzes.quiz', 'title category')
      .populate('completedChallenges.challenge', 'title category');

    // Category breakdown
    const categoryPoints = {};
    user.completedQuizzes.forEach(cq => {
      if (cq.quiz) {
        const cat = cq.quiz.category;
        categoryPoints[cat] = (categoryPoints[cat] || 0) + cq.pointsEarned;
      }
    });
    user.completedChallenges.forEach(cc => {
      if (cc.challenge) {
        const cat = cc.challenge.category;
        categoryPoints[cat] = (categoryPoints[cat] || 0) + cc.pointsEarned;
      }
    });

    // Recent activity
    const recentActivity = [
      ...user.completedQuizzes.map(cq => ({
        type: 'quiz',
        title: cq.quiz?.title || 'Quiz',
        points: cq.pointsEarned,
        date: cq.completedAt
      })),
      ...user.completedChallenges.map(cc => ({
        type: 'challenge',
        title: cc.challenge?.title || 'Challenge',
        points: cc.pointsEarned,
        date: cc.completedAt
      }))
    ].sort((a, b) => new Date(b.date) - new Date(a.date)).slice(0, 10);

    // Rank
    const higherRanked = await User.countDocuments({
      role: 'student',
      ecoPoints: { $gt: user.ecoPoints }
    });

    res.json({
      ecoPoints: user.ecoPoints,
      level: user.level,
      rank: higherRanked + 1,
      streak: user.streak,
      totalQuizzes: user.completedQuizzes.length,
      totalChallenges: user.completedChallenges.length,
      totalBadges: user.badges.length,
      categoryPoints,
      recentActivity
    });
  } catch (error) {
    console.error('Stats error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
