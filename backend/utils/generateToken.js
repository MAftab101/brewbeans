import jwt from "jsonwebtoken";
import { secretKey, refreshSecretKey } from "../config/jwtConfig.js";

// Access Token
export const generateAccessToken = (user) => {
  return jwt.sign(
    {
      id: user._id,
      email: user.email,
      role: user.role,
    },
    secretKey,
    {
      expiresIn: "15m",
    },
  );
};

// Refresh Token
export const generateRefreshToken = (user) => {
  return jwt.sign(
    {
      id: user._id,
    },
    refreshSecretKey,
    {
      expiresIn: "7d",
    },
  );
};
