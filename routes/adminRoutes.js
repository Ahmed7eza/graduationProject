const express = require("express");
const router = express.Router();
const adminController = require("../controllers/adminController");
const validtion = require("../validation/adminValidation");
const validateRequest = require("../middleware/validationRequest");




router.route("/signup").post(validtion.signupValidation, validateRequest, adminController.signup);

router.route("/login").post(validtion.loginValidation, validateRequest, adminController.login);

module.exports = router;