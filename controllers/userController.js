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
      "-password -passwordResetToken -passwordResetExpires -__v -refreshToken -refreshTokenExpires",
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
    if (req.body.childGender !== undefined)
      updateData.childGender = req.body.childGender;
    if (req.body.favouriteCartoon !== undefined)
      updateData.favouriteCartoon = req.body.favouriteCartoon;
    if (req.body.interests !== undefined && Array.isArray(req.body.interests))
      updateData.interests = req.body.interests;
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

const changeEmail = async (req, res, next) => {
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
    let Email = req.body.email;
    Email = Email.toString().toLowerCase().trim();
    const oldUser = await User.findOne({
      email: Email,
      _id: { $ne: req.currentUser._id },
    });
    if (oldUser) {
      return res.status(409).json({
        success: false,
        message: "Email already exists",
        data: null,
      });
    }
    user.email = Email;
    await user.save();
    const userData = {
      _id: user._id,
      parentName: user.parentName,
      email: user.email,
      childName: user.childName,
      childAge: user.childAge,
    };
    return res.status(200).json({
      success: true,
      message: "Email updated successfully",
      data: { user: userData },
    });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({
        success: false,
        message: "Email already exists",
        data: null,
      });
    }
    return res
      .status(500)
      .json({ success: false, message: "Error updating email", data: null });
  }
};

const changePassword = async (req, res, next) => {
  try {
    const user = await User.findById(req.currentUser._id);
    if (!user) {
      return res
        .status(404)
        .json({ success: false, message: "User not found", data: null });
    }
    const matchedOldPassword = await bcrypt.compare(
      req.body.currentPassword,
      user.password,
    );
    if (!matchedOldPassword) {
      return res.status(401).json({
        success: false,
        message: "Invalid password",
        data: null,
      });
    }
    const matchedNewPassword = await bcrypt.compare(
      req.body.newPassword,
      user.password,
    );
    if (matchedNewPassword) {
      return res.status(400).json({
        success: false,
        message: "New password must be different from current password",
        data: null,
      });
    }
    const hashedPassword = await bcrypt.hash(req.body.newPassword, 10);
    user.password = hashedPassword;
    await user.save();
    return res.status(200).json({
      success: true,
      message: "Password changed successfully",
      data: null,
    });
  } catch (error) {
    return res
      .status(500)
      .json({ success: false, message: "Error updating password", data: null });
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

const updateSelectedFears = async(req, res, next)=>{
  try {
    const user = await User.findById(req.currentUser._id);
    if (!user) {
      return res
        .status(404)
        .json({ success: false, message: "User not found", data: null });
    }
    user.selectedFears = req.body.selectedFears;
    await user.save();
    return res.status(200).json({
      success: true,
      message: "Selected fears updated successfully",
      data: user.selectedFears,
    });
  }catch (error) {
    return res
      .status(500)
      .json({ success: false, message: "Error updating fears", data: null });
  }
};

module.exports = {
  getProfile,
  updateProfile,
  changeEmail,
  changePassword,
  deleteProfile,
  updateSelectedFears,
};
