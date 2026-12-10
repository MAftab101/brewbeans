import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    // User Information
    name: {
      type: String,
      required: true,
      trim: true,
    },

    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },

    number: {
      type: String,
      required: true,
      unique: true,
    },

    password: {
      type: String,
      required: true,
    },

    role: {
      type: String,
      enum: ["user", "admin"],
      default: "user",
    },

    // Signup Email Verification OTP
    otp: {
      type: String,
      default: null,
    },

    otpExpiresAt: {
      type: Date,
      default: null,
    },

    emailVerified: {
      type: Boolean,
      default: false,
    },

    emailVerifiedAt: {
      type: Date,
      default: null,
    },

    // Forgot Password OTP
    resetPasswordOtp: {
      type: String,
      default: null,
    },

    resetPasswordOtpExpiresAt: {
      type: Date,
      default: null,
    },

    // Password Reset Temporary Token
    resetPasswordTokenHash: {
      type: String,
      default: null,
    },

    resetPasswordTokenExpiresAt: {
      type: Date,
      default: null,
    },
  },

  {
    timestamps: true,
  },
);

export const User = mongoose.model("User", userSchema);
