const express = require("express");
const router = express.Router();
const authController = require("../controllers/authController");
const validation = require("../validation/authValidation");
const validateRequest = require("../middleware/validationRequest");

router
  .route("/register")
  .post(
    validation.registerValidation,
    validateRequest,
    authController.register,
  );

router
  .route("/login")
  .post(validation.loginValidation, validateRequest, authController.login);

router
  .route("/refresh-token")
  .post(
    validation.refreshTokenValidation,
    validateRequest,
    authController.refreshAccessToken,
  );

router
  .route("/forgot-password")
  .post(
    validation.forgotPasswordValidation,
    validateRequest,
    authController.forgotPassword,
  );

router
  .route("/verify-reset-code")
  .post(
    validation.verifyResetCodeValidation,
    validateRequest,
    authController.verifyResetCode,
  );

router
  .route("/reset-password")
  .post(
    validation.resetPasswordValidation,
    validateRequest,
    authController.resetPassword,
  );

module.exports = router;
