const { check } = require("express-validator");

signupValidation = [
    check("fullName").notEmpty().withMessage("This field is required"),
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
    })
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

module.exports= {
    signupValidation,
    loginValidation
};

