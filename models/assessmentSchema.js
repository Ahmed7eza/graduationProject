const mongoose = require("mongoose");

const answerSchema = new mongoose.Schema(
  {
    questionCode: {
      type: String,
      required: true,
      trim: true,
      uppercase: true,
    },
    selectedOption: {
      type: String,
      required: true,
      trim: true,
    },
    selectedScore: {
      type: Number,
      required: true,
      min: 0,
      max: 3,
      validate: {
        validator: Number.isInteger,
        message: "Selected score must be an integer",
      },
    },
  },
  { _id: false },
);

const baselineSchema = new mongoose.Schema(
  {
    wakeUpsCount: {
      type: Number,
      required: true,
      min: 0,
    },
    needsLight: {
      type: Boolean,
      required: true,
    },
    fearStart: {
      type: String,
      required: true,
      trim: true,
    },
  },
  { _id: false },
);

const resultSchema = new mongoose.Schema(
  {
    score: {
      type: Number,
      required: true,
      min: 0,
    },
    level: {
      type: Number,
      required: true,
      min: 1,
    },
  },
  { _id: false },
);

const assessmentSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      unique: true,
    },
    parentAnswers: {
      type: [answerSchema],
      required: true,
    },
    baseline: {
      type: baselineSchema,
      required: true,
    },
    results: {
      type: resultSchema,
      required: true,
    },
  },
  { timestamps: true },
);

const Assessment = mongoose.model("Assessment", assessmentSchema);

module.exports = Assessment;
