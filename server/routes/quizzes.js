const express = require('express');
const router = express.Router();
const Quiz = require('../models/Quiz');
const User = require('../models/User');
const Badge = require('../models/Badge');
const { protect, teacherOnly } = require('../middleware/auth');

// @route   GET /api/quizzes
// @desc    Get all quizzes (with optional category filter)
// @access  Private
router.get('/', protect, async (req, res) => {
  try {
    const { category, difficulty } = req.query;
    let filter = {};
    
    if (category) filter.category = category;
    if (difficulty) filter.difficulty = difficulty;

    const quizzes = await Quiz.find(filter)
      .select('-questions.correctAnswer -questions.explanation')
      .sort({ createdAt: -1 });

    // Add completion status for current user
    const user = await User.findById(req.user._id);
    const quizzesWithStatus = quizzes.map(quiz => {
      const completed = user.completedQuizzes.find(
        cq => cq.quiz.toString() === quiz._id.toString()
      );
      return {
        ...quiz.toObject(),
        isCompleted: !!completed,
        userScore: completed ? completed.score : null
      };
    });

    res.json(quizzesWithStatus);
  } catch (error) {
    console.error('Get quizzes error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   GET /api/quizzes/:id
// @desc    Get single quiz with questions
// @access  Private
router.get('/:id', protect, async (req, res) => {
  try {
    const quiz = await Quiz.findById(req.params.id);
    if (!quiz) {
      return res.status(404).json({ message: 'Quiz not found' });
    }

    // Remove correct answers for the response (students shouldn't see them before attempting)
    const quizData = quiz.toObject();
    quizData.questions = quizData.questions.map(q => ({
      _id: q._id,
      question: q.question,
      options: q.options
    }));

    res.json(quizData);
  } catch (error) {
    console.error('Get quiz error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   POST /api/quizzes/:id/attempt
// @desc    Submit quiz answers and get results
// @access  Private
router.post('/:id/attempt', protect, async (req, res) => {
  try {
    const { answers } = req.body; // array of selected option indices
    const quiz = await Quiz.findById(req.params.id);
    
    if (!quiz) {
      return res.status(404).json({ message: 'Quiz not found' });
    }

    // Check if already completed
    const user = await User.findById(req.user._id);
    const alreadyCompleted = user.completedQuizzes.find(
      cq => cq.quiz.toString() === quiz._id.toString()
    );

    if (alreadyCompleted) {
      return res.status(400).json({ message: 'You have already completed this quiz' });
    }

    // Calculate score
    let correctCount = 0;
    const results = quiz.questions.map((q, index) => {
      const isCorrect = answers[index] === q.correctAnswer;
      if (isCorrect) correctCount++;
      return {
        question: q.question,
        selectedAnswer: answers[index],
        correctAnswer: q.correctAnswer,
        isCorrect,
        explanation: q.explanation,
        options: q.options
      };
    });

    const scorePercentage = Math.round((correctCount / quiz.questions.length) * 100);
    const pointsEarned = Math.round((scorePercentage / 100) * quiz.points);

    // Update user
    user.ecoPoints += pointsEarned;
    user.calculateLevel();
    user.completedQuizzes.push({
      quiz: quiz._id,
      score: scorePercentage,
      pointsEarned
    });

    // Check for badge awards
    const newBadges = await checkAndAwardBadges(user);

    await user.save({ validateBeforeSave: false });

    // Increment quiz attempt count
    quiz.attemptCount += 1;
    await quiz.save();

    res.json({
      quizTitle: quiz.title,
      totalQuestions: quiz.questions.length,
      correctAnswers: correctCount,
      scorePercentage,
      pointsEarned,
      totalEcoPoints: user.ecoPoints,
      newLevel: user.level,
      results,
      newBadges
    });
  } catch (error) {
    console.error('Quiz attempt error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   POST /api/quizzes
// @desc    Create a quiz (teachers only)
// @access  Private/Teacher
router.post('/', protect, teacherOnly, async (req, res) => {
  try {
    const quiz = await Quiz.create({
      ...req.body,
      createdBy: req.user._id
    });
    res.status(201).json(quiz);
  } catch (error) {
    console.error('Create quiz error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Helper: Check and award badges based on user progress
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
