import bcrypt from "bcrypt";
import crypto from "crypto";
import { User } from "../models/userModel.js";
import sendResetPasswordOtp from "../utils/sendResetPasswordOtp.js";

// Generate SHA-256 hash
const hashValue = (value) => {
  return crypto.createHash("sha256").update(value).digest("hex");
};

// STEP 1: Send OTP
export const forgotPassword = async (req, res) => {
  try {
    const { email } = req.body;

    if (!email) {
      return res.status(400).json({
        success: false,
        message: "Email is required.",
      });
    }

    const normalizedEmail = email.trim().toLowerCase();

    const user = await User.findOne({
      email: normalizedEmail,
      emailVerified: true,
    });

    // Use a generic response so the endpoint does not reveal
    // whether an email belongs to a registered account.
    const genericMessage =
      "If your verified account exists, a password reset OTP will be sent.";

    if (!user) {
      return res.status(200).json({
        success: true,
        message: genericMessage,
      });
    }

    // Generate a six-digit OTP
    const otp = crypto.randomInt(100000, 1000000).toString();

    user.resetPasswordOtp = hashValue(otp);
    user.resetPasswordOtpExpiresAt = new Date(Date.now() + 5 * 60 * 1000);

    // Remove any previous reset token
    user.resetPasswordTokenHash = null;
    user.resetPasswordTokenExpiresAt = null;

    await user.save();

    try {
      await sendResetPasswordOtp(user.email, otp);
    } catch (emailError) {
      user.resetPasswordOtp = null;
      user.resetPasswordOtpExpiresAt = null;
      await user.save();

      throw emailError;
    }

    return res.status(200).json({
      success: true,
      message: genericMessage,
    });
  } catch (error) {
    console.error("Forgot Password Error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to send OTP. Please try again later.",
    });
  }
};

// STEP 2: Verify OTP
export const verifyResetOtp = async (req, res) => {
  try {
    const { email, otp } = req.body;

    if (!email || !otp) {
      return res.status(400).json({
        success: false,
        message: "Email and OTP are required.",
      });
    }

    const user = await User.findOne({
      email: email.trim().toLowerCase(),
      emailVerified: true,
    });

    if (!user || !user.resetPasswordOtp || !user.resetPasswordOtpExpiresAt) {
      return res.status(400).json({
        success: false,
        message: "Invalid or expired OTP.",
      });
    }

    if (user.resetPasswordOtpExpiresAt.getTime() < Date.now()) {
      user.resetPasswordOtp = null;
      user.resetPasswordOtpExpiresAt = null;
      await user.save();

      return res.status(400).json({
        success: false,
        message: "OTP has expired. Please request a new one.",
      });
    }

    if (hashValue(String(otp).trim()) !== user.resetPasswordOtp) {
      return res.status(400).json({
        success: false,
        message: "Invalid OTP.",
      });
    }

    // OTP can only be used once
    user.resetPasswordOtp = null;
    user.resetPasswordOtpExpiresAt = null;

    // Generate a temporary password-reset token
    const resetToken = crypto.randomBytes(32).toString("hex");

    user.resetPasswordTokenHash = hashValue(resetToken);
    user.resetPasswordTokenExpiresAt = new Date(Date.now() + 10 * 60 * 1000);

    await user.save();

    return res.status(200).json({
      success: true,
      message: "OTP verified successfully.",
      resetToken,
    });
  } catch (error) {
    console.error("Verify Reset OTP Error:", error);

    return res.status(500).json({
      success: false,
      message: "Something went wrong. Please try again.",
    });
  }
};

// STEP 3: Reset Password
export const resetPassword = async (req, res) => {
  try {
    const { email, resetToken, newPassword, confirmPassword } = req.body;

    if (!email || !resetToken || !newPassword || !confirmPassword) {
      return res.status(400).json({
        success: false,
        message: "Please fill all fields.",
      });
    }

    if (newPassword.length < 8) {
      return res.status(400).json({
        success: false,
        message: "Password must be at least 8 characters long.",
      });
    }

    if (newPassword !== confirmPassword) {
      return res.status(400).json({
        success: false,
        message: "Passwords do not match.",
      });
    }

    const user = await User.findOne({
      email: email.trim().toLowerCase(),
      emailVerified: true,
    });

    if (
      !user ||
      !user.resetPasswordTokenHash ||
      !user.resetPasswordTokenExpiresAt
    ) {
      return res.status(400).json({
        success: false,
        message: "Invalid or expired reset session. Please start again.",
      });
    }

    if (user.resetPasswordTokenExpiresAt.getTime() < Date.now()) {
      user.resetPasswordTokenHash = null;
      user.resetPasswordTokenExpiresAt = null;
      await user.save();

      return res.status(400).json({
        success: false,
        message: "Reset session expired. Please request a new OTP.",
      });
    }

    if (hashValue(resetToken) !== user.resetPasswordTokenHash) {
      return res.status(400).json({
        success: false,
        message: "Invalid reset session.",
      });
    }

    // Hash the new password before saving
    user.password = await bcrypt.hash(newPassword, 10);

    // Clear reset credentials so they cannot be reused
    user.resetPasswordOtp = null;
    user.resetPasswordOtpExpiresAt = null;
    user.resetPasswordTokenHash = null;
    user.resetPasswordTokenExpiresAt = null;

    await user.save();

    return res.status(200).json({
      success: true,
      message: "Password reset successfully. You can now login.",
    });
  } catch (error) {
    console.error("Reset Password Error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to reset password. Please try again.",
    });
  }
};
