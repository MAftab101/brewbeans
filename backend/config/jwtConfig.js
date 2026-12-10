import "dotenv/config";

const secretKey = process.env.JWT_SECRET;
const refreshSecretKey = process.env.JWT_REFRESH_SECRET;

if (!secretKey || !refreshSecretKey) {
  throw new Error("JWT secrets are missing in backend/.env");
}

export { secretKey, refreshSecretKey };
