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

module.exports = router;
