import express from "express";

import {
  userRegister,
  verifyOtp,
  resendOtp,
} from "../controllers/userController.js";

import login from "../controllers/loginController.js";
import refreshToken from "../controllers/refreshController.js";

import {
  forgotPassword,
  verifyResetOtp,
  resetPassword,
} from "../controllers/passwordResetController.js";

export const userRouter = express.Router();

// Existing routes
userRouter.post("/register-user", userRegister);
userRouter.post("/login-user", login);
userRouter.post("/otp-verification", verifyOtp);
userRouter.post("/resend-otp", resendOtp);
userRouter.post("/refresh-token", refreshToken);

// Password reset routes
userRouter.post("/forgot-password", forgotPassword);
userRouter.post("/verify-reset-otp", verifyResetOtp);
userRouter.post("/reset-password", resetPassword);
