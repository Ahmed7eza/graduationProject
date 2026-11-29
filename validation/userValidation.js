const { check } = require("express-validator");

const updateProfileValidation = [
  check("parentName")
    .optional()
    .isString()
    .withMessage("This field must be characters")
    .bail()
    .trim()
    .notEmpty()
    .withMessage("This field is required"),

  check("childName")
    .optional()
    .isString()
    .withMessage("This field must be characters")
    .bail()
    .trim()
    .notEmpty()
    .withMessage("This field is required"),

  check("childAge")
    .optional()
    .notEmpty()
    .withMessage("This field is required")
    .bail()
    .isInt({ min: 4, max: 8 })
    .withMessage("The Age must be between 4 and 8 years old"),

  check().custom((value, { req }) => {
    const allowedFields = ["parentName", "childName", "childAge"];
    const isValid = Object.keys(req.body).every((field) =>
      allowedFields.includes(field),
    );
    if (!isValid) {
      throw new Error("This field is not allowed to be updated");
    }
    return true;
  }),
];

const deleteProfileValidation = [
  check("password")
    .isString()
    .bail()
    .trim()
    .notEmpty()
    .withMessage("This field is required"),
];

module.exports = {
  updateProfileValidation,
  deleteProfileValidation,
};
