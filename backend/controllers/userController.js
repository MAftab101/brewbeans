import { User } from "../models/userModel.js";
import bcrypt from "bcrypt";
import { randomInt } from "crypto";
import { sendOtpEmail } from "../utils/sendOtpEmail.js";

// Generate OTP
const generateOtp = () => {
  return randomInt(1000, 10000).toString();
};

// REGISTER USER
export const userRegister = async (req, res) => {
  try {
    const { name, email, number, password } = req.body;

    if (!name || !email || !number || !password) {
      return res.status(400).json({
        success: false,
        message: "Please fill all fields!",
      });
    }

    const normalizedEmail = email.trim().toLowerCase();

    const existingUser = await User.findOne({
      $or: [{ email: normalizedEmail }, { number: number.trim() }],
    });

    if (existingUser) {
      return res.status(409).json({
        success: false,
        message: "Email already exists!",
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const otp = generateOtp();

    const otpExpiresAt = new Date(Date.now() + 5 * 60 * 1000);

    const createdUser = await User.create({
      name,
      email: normalizedEmail,
      number: number.trim(),
      password: hashedPassword,
      otp,
      otpExpiresAt,
      emailVerified: false,
    });

    // Send OTP email
    try {
      const emailInfo = await sendOtpEmail(normalizedEmail, otp);

      console.log("OTP sent:", emailInfo.messageId);
    } catch (mailError) {
      console.error("EMAIL ERROR:", mailError);

      // Keep account but remove invalid OTP
      createdUser.otp = null;
      createdUser.otpExpiresAt = null;
      await createdUser.save();

      return res.status(500).json({
        success: false,
        message: "Account created, but OTP email failed. Please try again.",
      });
    }

    return res.status(201).json({
      success: true,
      message: "Registration successful! OTP sent to your email.",
      email: normalizedEmail,
    });
  } catch (error) {
    console.error("REGISTER ERROR:", error);

    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// VERIFY OTP
export const verifyOtp = async (req, res) => {
  try {
    const { email, otp } = req.body;

    if (!email || !otp) {
      return res.status(400).json({
        success: false,
        message: "Email and OTP are required!",
      });
    }

    if (!/^\d{4}$/.test(String(otp))) {
      return res.status(400).json({
        success: false,
        message: "Enter a valid 4-digit OTP!",
      });
    }

    const user = await User.findOne({
      email: email.trim().toLowerCase(),
    });

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found!",
      });
    }

    if (user.emailVerified) {
      return res.status(200).json({
        success: true,
        message: "Email already verified!",
      });
    }

    if (!user.otp || String(user.otp) !== String(otp)) {
      return res.status(400).json({
        success: false,
        message: "Invalid OTP!",
      });
    }

    if (!user.otpExpiresAt || user.otpExpiresAt.getTime() <= Date.now()) {
      user.otp = null;
      user.otpExpiresAt = null;
      await user.save();

      return res.status(400).json({
        success: false,
        message: "OTP expired! Please request a new OTP.",
      });
    }

    user.emailVerified = true;
    user.emailVerifiedAt = new Date();

    user.otp = null;
    user.otpExpiresAt = null;

    await user.save();

    return res.status(200).json({
      success: true,
      message: "Email verified successfully!",
    });
  } catch (error) {
    console.error("VERIFY OTP ERROR:", error);

    return res.status(500).json({
      success: false,
      message: "OTP verification failed!",
    });
  }
};

// RESEND OTP
export const resendOtp = async (req, res) => {
  try {
    const { email } = req.body;

    if (!email) {
      return res.status(400).json({
        success: false,
        message: "Email is required!",
      });
    }

    const user = await User.findOne({
      email: email.trim().toLowerCase(),
    });

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found!",
      });
    }

    if (user.emailVerified) {
      return res.status(400).json({
        success: false,
        message: "Email is already verified!",
      });
    }

    const otp = generateOtp();

    user.otp = otp;
    user.otpExpiresAt = new Date(Date.now() + 5 * 60 * 1000);

    await user.save();

    await sendOtpEmail(user.email, otp);

    return res.status(200).json({
      success: true,
      message: "New OTP sent successfully!",
    });
  } catch (error) {
    console.error("RESEND OTP ERROR:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to resend OTP. Please try again.",
    });
  }
};
