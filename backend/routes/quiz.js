const express = require('express');
const questions = require('../data/questions');
const Score = require('../models/Score');

const router = express.Router();
const nicknamePattern = /^[\p{L}\p{N} _-]+$/u;

router.get('/questions', (req, res) => {
  const publicQuestions = questions.map(({ id, text, options }) => ({
    id,
    text,
    options,
  }));

  res.json({ questions: publicQuestions });
});

router.post('/submit', async (req, res, next) => {
  if (!req.body || typeof req.body !== 'object' || Array.isArray(req.body)) {
    return res.status(400).json({ error: 'Request body must be an object.' });
  }

  const { nickname, answers } = req.body;

  if (
    typeof nickname !== 'string' ||
    nickname.trim().length < 2 ||
    nickname.trim().length > 20 ||
    !nicknamePattern.test(nickname.trim())
  ) {
    return res.status(400).json({
      error: 'Nickname must be 2–20 characters and use letters, numbers, spaces, hyphens, or underscores.',
    });
  }

  if (!Array.isArray(answers) || answers.length !== questions.length) {
    return res.status(400).json({
      error: `Submit one answer for each of the ${questions.length} questions.`,
    });
  }

  const answerByQuestionId = new Map();
  for (const answer of answers) {
    if (
      !answer ||
      typeof answer.questionId !== 'string' ||
      (answer.answerIndex !== null &&
        (!Number.isInteger(answer.answerIndex) ||
          answer.answerIndex < 0 ||
          answer.answerIndex > 3)) ||
      answerByQuestionId.has(answer.questionId)
    ) {
      return res.status(400).json({ error: 'Answers must contain a valid choice for each question.' });
    }

    answerByQuestionId.set(answer.questionId, answer.answerIndex);
  }

  if (questions.some(({ id }) => !answerByQuestionId.has(id))) {
    return res.status(400).json({ error: 'Answers must contain a valid choice for each question.' });
  }

  const score = questions.reduce(
    (total, question) =>
      total + (answerByQuestionId.get(question.id) === question.correctAnswer ? 1 : 0),
    0
  );

  try {
    const savedScore = await Score.create({
      nickname: nickname.trim(),
      score,
      totalQuestions: questions.length,
    });

    return res.status(201).json({
      result: {
        nickname: savedScore.nickname,
        score: savedScore.score,
        totalQuestions: savedScore.totalQuestions,
        createdAt: savedScore.createdAt,
      },
    });
  } catch (error) {
    return next(error);
  }
});

module.exports = router;
