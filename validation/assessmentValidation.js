const { body } = require("express-validator");

const submitAssessmentValidation = [
  body("parentAnswers")
    .exists()
    .withMessage("Parent answers are required")
    .bail()
    .isArray({ min: 34, max: 34 })
    .withMessage("Parent answers must contain exactly 34 answers"),

  body("parentAnswers.*.questionCode")
    .exists()
    .withMessage("Question code is required")
    .bail()
    .isString()
    .withMessage("Question code must be a string")
    .bail()
    .trim()
    .matches(/^P\d{2}$/)
    .withMessage("Invalid parent question code"),

  body("parentAnswers.*.selectedOption")
    .exists()
    .withMessage("Selected option is required")
    .bail()
    .isString()
    .withMessage("Selected option must be a string")
    .bail()
    .trim()
    .notEmpty()
    .withMessage("Selected option cannot be empty"),

  body("parentAnswers.*.selectedScore")
    .exists()
    .withMessage("Selected score is required")
    .bail()
    .isInt({ min: 0, max: 3 })
    .withMessage("Selected score must be 0, 1, 2, or 3")
    .toInt(),

  body("baseline")
    .exists()
    .withMessage("Baseline data is required")
    .bail()
    .isObject()
    .withMessage("Baseline must be an object"),

  body("baseline.wakeUpsCount")
    .exists()
    .withMessage("Wake ups count is required")
    .bail()
    .isInt({ min: 0 })
    .withMessage("Wake ups count must be a non-negative integer")
    .toInt(),

  body("baseline.needsLight")
    .exists()
    .withMessage("Needs light field is required")
    .bail()
    .isBoolean()
    .withMessage("Needs light must be true or false")
    .toBoolean(),

  body("baseline.fearStart")
    .exists()
    .withMessage("Fear start is required")
    .bail()
    .isString()
    .withMessage("Fear start must be a string")
    .bail()
    .trim()
    .notEmpty()
    .withMessage("Fear start cannot be empty"),
];

module.exports = {
  submitAssessmentValidation,
};