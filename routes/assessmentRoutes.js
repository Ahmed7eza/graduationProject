const express = require("express");
const router = express.Router();
const assessmentController = require("../controllers/assessmentController");
const verifyToken = require("../middleware/verifyToken");
const assessmentValidation = require("../validation/assessmentValidation");
const validationRequest = require("../middleware/validationRequest");

router.route("/questions").get(verifyToken, assessmentController.getAssessmentQuestions);

router
  .route("/submit")
  .post(
    verifyToken,
    assessmentValidation.submitAssessmentValidation,
    validationRequest,
    assessmentController.submitAssessment,
  );

module.exports = router;