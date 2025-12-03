import { Router } from "express";
import {
  addProduct,
  deleteProduct,
  editProduct,
  getAllProducts,
  getProductById,
} from "../controllers/products.controllers.js";

const productsRouter = Router();


productsRouter.get("/", getAllProducts);


productsRouter.get("/:id", getProductById);


productsRouter.post("/create", addProduct);


productsRouter.delete("/:id", deleteProduct);


productsRouter.put("/:id", editProduct);

export default productsRouter;
