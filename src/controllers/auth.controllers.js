import jwt from "jsonwebtoken";
import { JWT_SECRET } from "../config/jwt.config.js";

export const loginController = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        message: "Email y password son obligatorios",
      });
    }

    const user = {
      uid: "123",
      email,
      role: "user",
    };

    const token = jwt.sign(user, JWT_SECRET, {
      expiresIn: "1h",
    });

    return res.json({
      message: "Login exitoso",
      token,     
      user,
    });
  } catch (error) {
    console.error("Error en login:", error);
    return res.status(500).json({ message: "Error interno en login" });
  }
};
