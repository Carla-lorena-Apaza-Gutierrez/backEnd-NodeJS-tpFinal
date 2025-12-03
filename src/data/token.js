import jwt from "jsonwebtoken";
import "dotenv/config";

const JWT_SECRET = process.env.JWT_SECRET || "lsfm398fnsfj2Ar3q298";

export const generateToken = (userData) => {
  const payload = {
    id: userData.id,
    email: userData.email,
    role: userData.role || "admin",
  };

  const options = {
    expiresIn: "1h", 
  };

  return jwt.sign(payload, JWT_SECRET, options);
};
