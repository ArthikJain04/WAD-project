const express = require('express');
const router = express.Router();
const User = require('../models/User');
const { protect } = require('../middleware/auth');

// @route   GET /api/leaderboard
// @desc    Get global leaderboard (top 50)
// @access  Private
router.get('/', protect, async (req, res) => {
  try {
    const users = await User.find({ role: 'student' })
      .select('name school ecoPoints level avatar badges')
      .sort({ ecoPoints: -1 })
      .limit(50);

    const leaderboard = users.map((user, index) => ({
      rank: index + 1,
      _id: user._id,
      name: user.name,
      school: user.school,
      ecoPoints: user.ecoPoints,
      level: user.level,
      avatar: user.avatar,
      badgeCount: user.badges.length,
      isCurrentUser: user._id.toString() === req.user._id.toString()
    }));

    // Find current user's rank if not in top 50
    const currentUserInList = leaderboard.find(u => u.isCurrentUser);
    let currentUserRank = null;

    if (!currentUserInList) {
      const higherRanked = await User.countDocuments({
        role: 'student',
        ecoPoints: { $gt: req.user.ecoPoints }
      });
      currentUserRank = higherRanked + 1;
    }

    res.json({
      leaderboard,
      currentUserRank: currentUserInList ? currentUserInList.rank : currentUserRank
    });
  } catch (error) {
    console.error('Leaderboard error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   GET /api/leaderboard/school/:school
// @desc    Get school-level leaderboard
// @access  Private
router.get('/school/:school', protect, async (req, res) => {
  try {
    const users = await User.find({ 
      role: 'student',
      school: { $regex: new RegExp(req.params.school, 'i') }
    })
      .select('name school ecoPoints level avatar badges')
      .sort({ ecoPoints: -1 })
      .limit(50);

    const leaderboard = users.map((user, index) => ({
      rank: index + 1,
      _id: user._id,
      name: user.name,
      school: user.school,
      ecoPoints: user.ecoPoints,
      level: user.level,
      avatar: user.avatar,
      badgeCount: user.badges.length,
      isCurrentUser: user._id.toString() === req.user._id.toString()
    }));

    res.json({
      school: req.params.school,
      leaderboard
    });
  } catch (error) {
    console.error('School leaderboard error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
