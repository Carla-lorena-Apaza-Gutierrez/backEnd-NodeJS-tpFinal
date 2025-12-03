import jwt from "jsonwebtoken";
import { JWT_SECRET } from "../config/jwt.config.js";

export const authMiddleware = (req, res, next) => {
  const authHeader = req.headers["authorization"];
  console.log("🔐 Header Authorization recibido:", authHeader);

  if (!authHeader) {
    return res.status(401).json({
      error: "Unauthorized",
      message: "No se envió el encabezado Authorization",
    });
  }

  const match = authHeader.match(/^Bearer\s+(.+)$/i);
  if (!match) {
    return res.status(401).json({
      error: "Unauthorized",
      message: "Formato de Authorization inválido. Debe ser: Bearer <token>",
    });
  }

  let token = match[1].trim();

  if (token.startsWith('"') && token.endsWith('"')) {
    token = token.slice(1, -1);
  }

  console.log("🔍 Token puro:", token);
  console.log("🔬 Partes del JWT:", token.split(".").length);

  jwt.verify(token, JWT_SECRET, (err, decoded) => {
    if (err) {
      console.error("❌ Error verificando token:", err.message);
      return res.status(403).json({
        error: "Forbidden",
        message: "Token inválido o expirado",
      });
    }

    console.log("✅ Token válido. Payload:", decoded);
    req.user = decoded;
    next();
  });
};
