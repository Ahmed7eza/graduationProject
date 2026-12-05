const mongoose = require("mongoose");

const optionSchema = new mongoose.Schema(
  {
    text: {
      type: String,
      required: true,
      trim: true,
    },
    score: {
      type: Number,
      required: true,
      min: 0,
    },
  },
  { _id: false },
);

const assessmentQuestionSchema = new mongoose.Schema(
  {
    questionCode: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      uppercase: true,
    },
    questionText: {
      type: String,
      required: true,
      trim: true,
    },
    target: {
      type: String,
      required: true,
      enum: ["Parent", "Child"],
    },
    options: {
      type: [optionSchema],
      required: true,
      validate: {
        validator: (options) => Array.isArray(options) && options.length >= 2,
        message: "A question must have at least two options",
      },
    },
    order: {
      type: Number,
      required: true,
      min: 1,
    },
    isActive: {
      type: Boolean,
      default: true,
    },
  },
  { timestamps: true },
);

assessmentQuestionSchema.index({ target: 1, order: 1 }, { unique: true });

const AssessmentQuestion = mongoose.model(
  "AssessmentQuestion",
  assessmentQuestionSchema,
);

module.exports = AssessmentQuestion;
