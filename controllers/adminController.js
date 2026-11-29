const Admin = require("../models/adminSchema");
const bcrypt = require("bcrypt");
const generateJWT = require("../utils/generateJWT");

const signup = async (req, res, next) => {
  try {
    let Email = req.body.email;
    Email = Email.toString().toLowerCase().trim();
    const oldAdmin = await Admin.findOne({ email: Email });
    if (oldAdmin) {
      return res
        .status(409)
        .json({ success: false, message: "Admin already exists", data: null });
    }
    const hashedPassword = await bcrypt.hash(req.body.password, 10);
    const admin = new Admin({
      fullName: req.body.fullName,
      email: Email,
      password: hashedPassword
    });
    await admin.save();
    const adminData ={
      _id: admin._id,
      fullName: admin.fullName,
      email: admin.email
    };
    res.status(201).json({
      success: true,
      message: "Account created successfully",
      data: { adminData },
    });
  } catch (error) {
    res
      .status(500)
      .json({ success: false, message: "Internal server error", data: null });
  }
};

const login = async (req, res, next) => {
  try {
    let Email = req.body.email;
    Email = Email.toString().toLowerCase().trim();
    const existingAdmin = await Admin.findOne({ email: Email });
    if (!existingAdmin) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password",
        data: null,
      });
    }
    const matchedPassword = await bcrypt.compare(
      req.body.password,
      existingAdmin.password,
    );
    if (!matchedPassword) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password",
        data: null,
      });
    }
    const token = await generateJWT({
      _id: existingAdmin._id,
      email: Email,
    });
    return res
      .status(200)
      .json({ success: true, message: "login successfully", data: { token } });
  } catch (error) {
    res
      .status(500)
      .json({ success: false, message: "Error login", data: null });
  }
};



module.exports = {
    signup,
    login
}