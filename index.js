import express from "express";
import cors from "cors";
import bodyParser from "body-parser";
import { configDotenv } from "dotenv";

import authRouter from "./src/routes/auth.routes.js";
import productsRouter from "./src/routes/products.routes.js";
import { authMiddleware } from "./src/middleware/auth.middleware.js";

configDotenv();

const app = express();
const PORT = process.env.PORT || 3000;

const corsConfig = {
  origin: ["http://localhost:3000", "https://midominio.com"],
  methods: ["GET", "POST", "PUT", "DELETE"],
  allowedHeaders: ["Content-Type", "Authorization"],
  exposedHeaders: ["Content-Length"],
  credentials: true,
  maxAge: 600,
  optionsSuccessStatus: 204,
};

app.use(cors(corsConfig));

app.use(bodyParser.json());

app.use((req, res, next) => {
  req.url = decodeURIComponent(req.url).trim();
  next();
});


app.use("/auth", authRouter);

app.get("/api/status", (req, res) => {
  res.status(200).json({
    status: "ok",
    message: "API funcionando",
    timestamp: new Date().toISOString(),
  });
});



app.use("/api/products", authMiddleware, productsRouter);


app.use((req, res, next) => {
  res.status(404).json({
    error: "Not Found",
    message: `La ruta ${req.method} ${req.originalUrl} no existe en este servidor`,
  });
});


app.use((err, req, res, next) => {
  console.error("🔥 Error global:", err);
  res.status(500).json({
    error: "Internal Server Error",
    message: err.message || "Ha ocurrido un error inesperado",
  });
});

app.listen(PORT, () => {
  console.log(`Servidor escuchando en http://localhost:${PORT}`);
});
