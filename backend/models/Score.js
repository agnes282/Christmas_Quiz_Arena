const mongoose = require('mongoose');

const scoreSchema = new mongoose.Schema(
  {
    nickname: {
      type: String,
      required: true,
      trim: true,
      minlength: 2,
      maxlength: 20,
    },
    score: {
      type: Number,
      required: true,
      min: 0,
      max: 10,
    },
    totalQuestions: {
      type: Number,
      required: true,
      enum: [10],
    },
  },
  { timestamps: true }
);

scoreSchema.index({ score: -1, createdAt: 1 });

module.exports = mongoose.model('Score', scoreSchema);
