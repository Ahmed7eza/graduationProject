const { check } = require("express-validator");

const registerValidation = [
  check("parentName").notEmpty().withMessage("This field is required"),
  check("email")
    .notEmpty()
    .withMessage("This field is required")
    .bail()
    .isEmail()
    .withMessage("This must be an email"),
  check("password")
    .notEmpty()
    .withMessage("This field is required")
    .bail()
    .isLength({ min: 8 })
    .withMessage("The password must be at least 8 characters"),
  check("confirmPassword")
    .notEmpty()
    .withMessage("you must write the password again here")
    .bail()
    .custom((value, { req }) => {
      if (value === req.body.password) return true;
      else throw new Error(`Password doesn't match`);
    }),
  check("childName").notEmpty().withMessage("This field is required"),
  check("childAge")
    .notEmpty()
    .withMessage("This field is required")
    .bail()
    .isInt({ min: 4, max: 10 })
    .withMessage("The Age must be between 4 and 10 years old"),
  check("childGender")
    .notEmpty()
    .withMessage("This field is required")
    .bail()
    .isIn(["Male", "Female"])
    .withMessage("Gender must be either Male or Female"),
  check("favouriteCartoon")
    .notEmpty()
    .withMessage("This field is required")
    .bail()
    .isString()
    .withMessage("Favourite cartoon must be a string"),
  check("interests")
    .notEmpty()
    .withMessage("This field is required")
    .bail()
    .isArray()
    .withMessage("Selected interest must be an array")
    .bail()
    .custom((interests) => {
      if (interests.length === 0) {
        throw new Error("You must select at least one interest");
      }
      const isValid = interests.every(
        (interest) =>
          typeof interest === "string" && interest.trim().length > 0,
      );
      if (!isValid) {
        throw new Error("All interests must be non-empty strings");
      }
      return true;
    }),
];

const loginValidation = [
  check("email")
    .notEmpty()
    .withMessage("This field is required")
    .bail()
    .isEmail()
    .withMessage("This must be an email"),
  check("password").notEmpty().withMessage("This field is required"),
];

const refreshTokenValidation = [
  check("refreshToken")
    .isString()
    .withMessage("Refresh token must be a string")
    .bail()
    .notEmpty()
    .withMessage("Refresh token is required"),
];

const forgotPasswordValidation = [
  check("email")
    .notEmpty()
    .withMessage("This field is required")
    .bail()
    .isEmail()
    .withMessage("This must be an email"),
];

const verifyResetCodeValidation = [
  check("email")
    .notEmpty()
    .withMessage("This field is required")
    .bail()
    .isEmail()
    .withMessage("This must be an email"),
  check("resetCode")
    .notEmpty()
    .withMessage("This field is required")
    .bail()
    .isLength({ min: 6, max: 6 })
    .withMessage("The reset code must be exactly 6 digits")
    .bail()
    .isNumeric()
    .withMessage("The reset code must contain numbers only"),
];

const resetPasswordValidation = [
  check("email")
    .notEmpty()
    .withMessage("This field is required")
    .bail()
    .isEmail()
    .withMessage("This must be an email"),
  check("resetCode")
    .notEmpty()
    .withMessage("This field is required")
    .bail()
    .isLength({ min: 6, max: 6 })
    .withMessage("The reset code must be exactly 6 digits")
    .bail()
    .isNumeric()
    .withMessage("The reset code must contain numbers only"),
  check("password")
    .notEmpty()
    .withMessage("This field is required")
    .bail()
    .isLength({ min: 8 })
    .withMessage("The password must be at least 8 characters"),
  check("confirmPassword")
    .notEmpty()
    .withMessage("You must write the password again here")
    .bail()
    .custom((value, { req }) => {
      if (value === req.body.password) return true;
      else throw new Error(`Password doesn't match`);
    }),
];

module.exports = {
  registerValidation,
  loginValidation,
  forgotPasswordValidation,
  verifyResetCodeValidation,
  resetPasswordValidation,
  refreshTokenValidation,
};
