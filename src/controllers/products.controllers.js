import * as productService from "../services/products.services.js";

export const addProduct = async (req, res, next) => {
  try {
    const productData = req.body;

    
    if (!productData || Object.keys(productData).length === 0) {
      return res.status(400).json({
        message: "Los datos del producto son obligatorios",
      });
    }

    const newProduct = await productService.addProductService(productData);
    return res.status(201).json(newProduct);

  } catch (error) {
    next(error);
  }
};

export const deleteProduct = async (req, res, next) => {
  try {
    const { id } = req.params;

    if (!id) {
      return res.status(400).json({
        message: "El ID del producto es obligatorio",
      });
    }

    await productService.deleteProductService(id);

    return res.status(200).json({
      message: `Producto con ID ${id} eliminado correctamente`,
    });

  } catch (error) {
    next(error);
  }
};

export const editProduct = async (req, res, next) => {
  try {
    const { id } = req.params;
    const productUpdates = req.body;

    if (!id || !productUpdates) {
      return res.status(400).json({
        message: "ID del producto y datos de actualización son obligatorios",
      });
    }

    const updatedProduct = await productService.editProductService(id, productUpdates);
    return res.status(200).json(updatedProduct);

  } catch (error) {
    next(error);
  }
};

export const getAllProducts = async (req, res, next) => {
  try {
    console.log("Solicitando listado de productos…");
    const products = await productService.getAllProductsService();
    return res.status(200).json(products);

  } catch (error) {
    next(error);
  }
};

export const getProductById = async (req, res, next) => {
  try {
    const { id } = req.params;

    if (!id) {
      return res.status(400).json({
        message: "El ID del producto es obligatorio",
      });
    }

    const product = await productService.getProductByIdService(id);

    if (!product) {
      return res.status(404).json({
        message: "Producto no encontrado",
      });
    }

    return res.status(200).json(product);

  } catch (error) {
    next(error);
  }
};
