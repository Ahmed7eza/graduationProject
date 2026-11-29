const User = require("../models/userSchema");
const bcrypt = require("bcrypt");

const getProfile = async (req, res, next) => {
  try {
    const user = await User.findById(req.currentUser._id).select(
      "-password -passwordResetToken -passwordResetExpires -__v",
    );
    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
        data: null,
      });
    }
    return res.status(200).json({
      success: true,
      message: "profile opened successfuly",
      data: { user: user },
    });
  } catch (error) {
    return res
      .status(500)
      .json({ success: false, message: "Error opening profile", data: null });
  }
};

const updateProfile = async (req, res, next) => {
  try {
    const user = await User.findById(req.currentUser._id).select(
      "-password -passwordResetToken -passwordResetExpires -__v",
    );
    if (!user) {
      return res
        .status(404)
        .json({ success: false, message: "User not found", data: null });
    }
    const updateData = {};
    if (req.body.parentName !== undefined)
      updateData.parentName = req.body.parentName;
    if (req.body.childName !== undefined)
      updateData.childName = req.body.childName;
    if (req.body.childAge !== undefined)
      updateData.childAge = req.body.childAge;
    const fields = Object.keys(updateData);
    if (fields.length === 0) {
      return res
        .status(400)
        .json({ success: false, message: "No fields to update", data: null });
    }
    Object.assign(user, updateData);
    await user.save();
    return res.status(200).json({
      success: true,
      message: "Profile updated successfully",
      data: { user: user },
    });
  } catch (error) {
    return res
      .status(500)
      .json({ success: false, message: "Error updating profile", data: null });
  }
};

const deleteProfile = async (req, res, next) => {
  try {
    const user = await User.findById(req.currentUser._id);
    if (!user) {
      return res
        .status(404)
        .json({ success: false, message: "User not found", data: null });
    }
    const matchedPassword = await bcrypt.compare(
      req.body.password,
      user.password,
    );
    if (!matchedPassword) {
      return res.status(401).json({
        success: false,
        message: "Invalid password",
        data: null,
      });
    }
    await User.deleteOne();
    return res.status(200).json({
      success: true,
      message: "Profile deleted successfully",
      data: null,
    });
  } catch (error) {
    return res
      .status(500)
      .json({ success: false, message: "Error deleting profile", data: null });
  }
};

module.exports = {
  getProfile,
  updateProfile,
  deleteProfile,
};
