const express = require("express");
const router = express.Router();
const verifyToken = require("../middleware/authMiddleware");
const userController = require("../controllers/userController");
const userValidation = require("../validation/userValidation");
const validateRequest = require("../middleware/validationRequest");

router
  .route("/profile")
  .get(verifyToken, userController.getProfile)
  .patch(
    verifyToken,
    userValidation.updateProfileValidation,
    validateRequest,
    userController.updateProfile,
  )
  .delete(
    verifyToken,
    userValidation.deleteProfileValidation,
    validateRequest,
    userController.deleteProfile,
  );

router
  .route("/change-email")
  .patch(
    verifyToken,
    userValidation.changeEmailValidation,
    validateRequest,
    userController.changeEmail,
  );

router
  .route("/change-password")
  .patch(
    verifyToken,
    userValidation.changePasswordValidation,
    validateRequest,
    userController.changePassword,
  );

router
  .route("/fears")
  .patch(
    verifyToken,
    userValidation.selectedFearsValidation,
    validateRequest,
    userController.updateSelectedFears,
  );

module.exports = router;
