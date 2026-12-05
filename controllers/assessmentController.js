const User = require("../models/userSchema");
const AssessmentQuestion = require("../models/assessmentQuestionSchema");

const getAssessmentQuestions = async (req, res, next) => {
  try {
    const user = await User.findById(req.currentUser._id);
    if (!user) {
      return res
        .status(404)
        .json({ success: false, message: "User not found", data: null });
    }
    if (
      req.query.target === "Parent" ||
      (req.query.target === "Child" && user.childAge >= 6)
    ) {
      const assessmentQuestion = await AssessmentQuestion.find({
        target: req.query.target,
      }).sort({ order: 1 }).select(
      "-_id -createdAt -isActive -updatedAt -__v",
    );
      return res.status(200).json({
        success: true,
        message: "Questions retrieved successfully",
        data: assessmentQuestion,
      });
    } else if (req.query.target === "Child" && user.childAge < 6) {
      return res.status(403).json({
        success: false,
        message:
          "Child questions are not available for children under 6 years old",
        data: null,
      });
    }
    if (req.query.target !== "Parent" && req.query.target !== "Child") {
      return res
        .status(400)
        .json({
          success: false,
          message: "Invalid assessment target",
          data: null,
        });
    }
  } catch (error) {
    return res
      .status(500)
      .json({ success: false, message: "Error getting questions", data: null });
  }
};

module.exports = {
  getAssessmentQuestions,
};
