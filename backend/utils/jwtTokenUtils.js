import jwt from "jsonwebtoken";
import crypto from "crypto";
const generateToken = (user) => {
  const secretKey = crypto.randomBytes(32).toString("hex");
  const token = jwt.sign(
    {
      id: user.id,
      name: user.name,
      password: user.password,
    },
    secretKey,
    {
      expiresIn: "1h",
    },
  );
};
export default generateToken;
