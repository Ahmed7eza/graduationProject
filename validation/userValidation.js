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

const changeEmailValidation = [
  check("email")
    .notEmpty()
    .withMessage("This field is required")
    .bail()
    .isEmail()
    .withMessage("This must be an email")
    .normalizeEmail(),
  check("password")
    .isString()
    .bail()
    .notEmpty()
    .withMessage("This field is required"),
];

const changePasswordValidation = [
  check("currentPassword")
    .isString()
    .bail()
    .notEmpty()
    .withMessage("This field is required"),
  check("newPassword")
    .isString()
    .withMessage("Password must be a string")
    .bail()
    .notEmpty()
    .withMessage("This field is required")
    .bail()
    .isLength({ min: 8 })
    .withMessage("The password must be at least 8 characters"),
  check("confirmNewPassword")
    .isString()
    .withMessage("Password must be a string")
    .bail()
    .notEmpty()
    .withMessage("you must write the password again here")
    .bail()
    .custom((value, { req }) => {
      if (value === req.body.newPassword) return true;
      else throw new Error(`Password doesn't match`);
    }),
];

const deleteProfileValidation = [
  check("password")
    .isString()
    .bail()
    .notEmpty()
    .withMessage("This field is required"),
];

const allowedFears = [
  "darkness",
];

const selectedFearsValidation = [
  check("selectedFears")
    .exists()
    .withMessage("Selected fears are required")
    .bail()
    .isArray()
    .withMessage("Selected fears must be an array")
    .bail()
    .custom((fears) => {
      if (fears.length === 0) {
        throw new Error("You must select at least one fear");
      }

      const isValid = fears.every(
        (fear) =>
          typeof fear === "string" && allowedFears.includes(fear),
      );

      if (!isValid) {
        throw new Error("One or more selected fears are invalid");
      }

      if (new Set(fears).size !== fears.length) {
        throw new Error("Duplicate fears are not allowed");
      }

      return true;
    }),
];

module.exports = {
  updateProfileValidation,
  changeEmailValidation,
  changePasswordValidation,
  deleteProfileValidation,
  selectedFearsValidation,
};
