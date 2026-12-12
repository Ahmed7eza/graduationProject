const User = require("../models/userSchema");
const AssessmentQuestion = require("../models/assessmentQuestionSchema");
const Assessment = require("../models/assessmentSchema");

const getAssessmentQuestions = async (req, res, next) => {
  try {
    const user = await User.findById(req.currentUser._id);
    if (!user) {
      return res
        .status(404)
        .json({ success: false, message: "User not found", data: null });
    }
    const questions = await AssessmentQuestion.find({
      isActive: true,
    })
      .sort({ order: 1 })
      .select("-_id -createdAt -isActive -updatedAt -__v");
    return res.status(200).json({
      success: true,
      message: "Questions retrieved successfully",
      data: questions,
    });
  } catch (error) {
    return res
      .status(500)
      .json({ success: false, message: "Error getting questions", data: null });
  }
};

const validateAnswers = (answers, questions) => {
  if (answers.length !== questions.length) {
    return false;
  }

  const questionMap = new Map(
    questions.map((question) => [question.questionCode, question]),
  );

  const answeredQuestions = new Set();

  for (const answer of answers) {
    const question = questionMap.get(answer.questionCode);

    if (!question || answeredQuestions.has(answer.questionCode)) {
      return false;
    }

    const selectedOption = question.options.find(
      (option) =>
        option.text === answer.selectedOption &&
        option.score === answer.selectedScore,
    );

    if (!selectedOption) {
      return false;
    }

    answeredQuestions.add(answer.questionCode);
  }

  return answeredQuestions.size === questions.length;
};

const submitAssessment = async (req, res, next) => {
  try {
    const user = await User.findById(req.currentUser._id);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
        data: null,
      });
    }
    const existingAssessment = await Assessment.findOne({
      user: user._id,
    });

    if (existingAssessment) {
      return res.status(409).json({
        success: false,
        message: "Assessment already submitted",
        data: null,
      });
    }

    const { parentAnswers, baseline } = req.body;

    const parentQuestions = await AssessmentQuestion.find({
      isActive: true,
    }).sort({ order: 1 });

    if (parentQuestions.length !== 34) {
      return res.status(500).json({
        success: false,
        message: "Parent questions configuration is incorrect",
        data: null,
      });
    }

    const validParentAnswers = validateAnswers(parentAnswers, parentQuestions);

    if (!validParentAnswers) {
      return res.status(400).json({
        success: false,
        message: "Invalid parent answers",
        data: null,
      });
    }

    const score = parentAnswers.reduce(
      (total, answer) => total + answer.selectedScore,
      0,
    );
    let level;

    if (score <= 67) {
      level = 1;
    } else if (score >= 68 && score <= 102) {
      level = 2;
    }

    // Create Assessment
    const assessment = await Assessment.create({
      user: user._id,
      parentAnswers,
      baseline,
      results: {
        score,
        level,
      },
    });

    return res.status(201).json({
      success: true,
      message: "Assessment submitted successfully",
      data: assessment,
    });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({
        success: false,
        message: "Assessment already submitted",
        data: null,
      });
    }

    console.error(error);

    return res.status(500).json({
      success: false,
      message: "Error calculating score",
      data: null,
    });
  }
};

module.exports = {
  getAssessmentQuestions,
  submitAssessment,
};
