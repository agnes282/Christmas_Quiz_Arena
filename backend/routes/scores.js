const express = require('express');
const Score = require('../models/Score');

const router = express.Router();

router.get('/leaderboard', async (req, res, next) => {
  try {
    const scores = await Score.find()
      .sort({ score: -1, createdAt: 1 })
      .limit(10)
      .select('nickname score totalQuestions createdAt')
      .lean();

    return res.json({ leaderboard: scores });
  } catch (error) {
    return next(error);
  }
});

module.exports = router;
