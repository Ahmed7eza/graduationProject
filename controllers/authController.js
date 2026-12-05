const User = require("../models/userSchema");
const bcrypt = require("bcrypt");
const generateJWT = require("../utils/generateJWT");
const crypto = require("crypto");
const nodemailer = require("nodemailer");
const generateRefreshToken = require("../utils/generateRefreshToken");

const register = async (req, res, next) => {
  try {
    let Email = req.body.email;
    Email = Email.toString().toLowerCase().trim();
    const oldUser = await User.findOne({ email: Email });
    if (oldUser) {
      return res
        .status(409)
        .json({ success: false, message: "User already exists", data: null });
    }
    const hashedPassword = await bcrypt.hash(req.body.password, 10);
    const user = new User({
      parentName: req.body.parentName,
      email: Email,
      password: hashedPassword,
      childName: req.body.childName,
      childAge: req.body.childAge,
      childGender: req.body.childGender,
      favouriteCartoon: req.body.favouriteCartoon,
      interests: req.body.interests,
    });
    await user.save();
    const userData = {
      _id: user._id,
      parentName: user.parentName,
      email: user.email,
      childName: user.childName,
      childAge: user.childAge,
      childGender:user.childGender,
      favouriteCartoon: user.favouriteCartoon,
      interests: user.interests,
    };
    res.status(201).json({
      success: true,
      message: "Account created successfully",
      data: { userData },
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
    const existingUser = await User.findOne({ email: Email });
    if (!existingUser) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password",
        data: null,
      });
    }
    const matchedPassword = await bcrypt.compare(
      req.body.password,
      existingUser.password,
    );
    if (!matchedPassword) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password",
        data: null,
      });
    }
    const accessToken = await generateJWT({
      _id: existingUser._id,
      email: Email,
    });
    const { refreshToken, hashedToken, expiresAt } = generateRefreshToken();
    existingUser.refreshToken = hashedToken;
    existingUser.refreshTokenExpires = expiresAt;
    await existingUser.save();
    return res
      .status(200)
      .json({ success: true, message: "login successfully", data: { accessToken, refreshToken } });
  } catch (error) {
    return res
      .status(500)
      .json({ success: false, message: "Error login", data: null });
  }
};

const refreshAccessToken = async (req, res, next) => {
  try {
    const { refreshToken } = req.body;
    if (!refreshToken) {
      return res.status(400).json({
        success: false,
        message: "Refresh token is required",
        data: null,
      });
    }
    const hashedToken = crypto
      .createHash("sha256")
      .update(refreshToken)
      .digest("hex");
    const user = await User.findOne({
      refreshToken: hashedToken,
      refreshTokenExpires: { $gt: new Date() },
    });

    if (!user) {
      return res.status(401).json({
        success: false,
        message: "Invalid or expired refresh token",
        data: null,
      });
    }
    const accessToken = await generateJWT({
      _id: user._id,
      email: user.email,
    });

    const {
      refreshToken: newRefreshToken,
      hashedToken: newHashedToken,
      expiresAt,
    } = generateRefreshToken();
    user.refreshToken = newHashedToken;
    user.refreshTokenExpires = expiresAt;
    await user.save();
    return res.status(200).json({
      success: true,
      message: "Token refreshed successfully",
      data: {
        accessToken,
        refreshToken: newRefreshToken,
      },
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Error refreshing token",
      data: null,
    });
  }
};

const forgotPassword = async (req, res, next) => {
  let existUser = null;
  try {
    let Email = req.body.email;
    Email = Email.toString().toLowerCase().trim();
    existUser = await User.findOne({ email: Email });
    if (!existUser) {
      return res.status(200).json({
        success: true,
        message: "If the email exists, a reset code will be sent.",
        data: null,
      });
    }
    const token = crypto.randomInt(100000, 1000000).toString();
    const resetToken = crypto
      .createHmac("sha256", process.env.RESET_TOKEN_SECRET)
      .update(token)
      .digest("hex");
    existUser.passwordResetToken = resetToken;
    existUser.passwordResetExpires = Date.now() + 600000;
    await existUser.save();
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.USER_EMAIL,
        pass: process.env.USER_PASSWORD,
      },
    });
    const mailOptions = {
      from: process.env.USER_EMAIL,
      to: Email,
      subject: "Password Reset Code",
      html: `
        <div>
          <h2>Password Reset</h2>
          <p>Your password reset code is:</p>
          <h1>${token}</h1>
          <p>This code expires in 10 minutes.</p>
          <p>If you didn't request a password reset, ignore this email.</p>
        </div>
      `,
    };
    await transporter.sendMail(mailOptions);
    return res.status(200).json({
      success: true,
      message: "If the email exists, a reset code will be sent.",
      data: null,
    });
  } catch (error) {
    if (existUser) {
      try {
        existUser.passwordResetToken = null;
        existUser.passwordResetExpires = null;
        await existUser.save();
      } catch (dbError) {
        console.log("Error clearing reset token:", dbError);
      }
    }

    console.log("Forgot password error:", error);
    res
      .status(500)
      .json({ success: false, message: "Error forgot password", data: null });
  }
};

const verifyResetCode = async (req, res, next) => {
  try {
    const Email = req.body.email.toLowerCase().trim();
    const resetCode = req.body.resetCode.toString();

    const hashedToken = crypto
      .createHmac("sha256", process.env.RESET_TOKEN_SECRET)
      .update(resetCode)
      .digest("hex");

    const existUser = await User.findOne({
      email: Email,
      passwordResetToken: hashedToken,
      passwordResetExpires: { $gt: Date.now() },
    });

    if (!existUser) {
      return res.status(400).json({
        success: false,
        message: "Invalid or expired reset code",
        data: null,
      });
    }

    return res.status(200).json({
      success: true,
      message: "Reset code verified successfully",
      data: null,
    });
  } catch (error) {
    console.log("Verify reset code error:", error);

    return res.status(500).json({
      success: false,
      message: "Error verifying reset code",
      data: null,
    });
  }
};

const resetPassword = async (req, res, next) => {
  try {
    const Email = req.body.email.toLowerCase().trim();
    const resetCode = req.body.resetCode.toString();
    const { password } = req.body;

    const hashedToken = crypto
      .createHmac("sha256", process.env.RESET_TOKEN_SECRET)
      .update(resetCode)
      .digest("hex");

    const existUser = await User.findOne({
      email: Email,
      passwordResetToken: hashedToken,
      passwordResetExpires: { $gt: Date.now() },
    });

    if (!existUser) {
      return res.status(400).json({
        success: false,
        message: "Invalid or expired reset code",
        data: null,
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    existUser.password = hashedPassword;

    existUser.passwordResetToken = null;
    existUser.passwordResetExpires = null;

    await existUser.save();

    return res.status(200).json({
      success: true,
      message: "Password reset successfully",
      data: null,
    });
  } catch (error) {
    console.log("Reset password error:", error);

    return res.status(500).json({
      success: false,
      message: "Error resetting password",
      data: null,
    });
  }
};



module.exports = {
  register,
  login,
  forgotPassword,
  verifyResetCode,
  resetPassword,
  refreshAccessToken,
};
