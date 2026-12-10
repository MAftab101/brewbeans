import { User } from "../models/userModel.js";
import bcrypt from "bcrypt";

import {
  generateAccessToken,
  generateRefreshToken,
} from "../utils/generateToken.js";

const loginService = async (email, password) => {
  const existingUser = await User.findOne({
    email: email.trim().toLowerCase(),
  });

  if (!existingUser) {
    throw new Error("User not found!");
  }

  const isPasswordValid = await bcrypt.compare(password, existingUser.password);

  if (!isPasswordValid) {
    throw new Error("Invalid password!");
  }

  // Check email verification
  if (!existingUser.emailVerified) {
    throw new Error("Please verify your email before login!");
  }

  // Generate both tokens
  const accessToken = generateAccessToken(existingUser);
  const refreshToken = generateRefreshToken(existingUser);

  return {
    accessToken,
    refreshToken,

    user: {
      id: existingUser._id,
      name: existingUser.name,
      email: existingUser.email,
      number: existingUser.number,
      role: existingUser.role,
    },
  };
};

export default loginService;
