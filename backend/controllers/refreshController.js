import jwt from "jsonwebtoken";
import { User } from "../models/userModel.js";
import { generateAccessToken } from "../utils/generateToken.js";

const refreshToken = async (req, res) => {
  try {
    const { refreshToken } = req.body;

    if (!refreshToken) {
      return res.status(401).json({
        message: "Refresh token is required",
      });
    }
    const decoded = jwt.verify(refreshToken, process.env.JWT_REFRESH_SECRET);
    const user = await User.findById(decoded.id);
    if (!user || !user.emailVerified) {
      return res.status(403).json({
        message: "User not found or email not verified",
      });
    }
    const newAccessToken = generateAccessToken(user);
    return res.status(200).json({
      success: true,
      accessToken: newAccessToken,
    });
  } catch (error) {
    return res.status(401).json({
      success: false,
      message: "Refresh token invalid or expired. Please login again.",
    });
  }
};

export default refreshToken;
