const express = require("express");
const router = express.Router();
const assessmentController = require("../controllers/assessmentController");
const verifyToken = require("../middleware/verifyToken");

router.route("/questions").get(verifyToken, assessmentController.getAssessmentQuestions);

module.exports = router;