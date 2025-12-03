import {
  agregarProducto,
  eliminarProducto,
  obtenerProducto,
  obtenerProductos,
  actualizarProducto
} from "../models/products.models.js";


export const addProductService = async (product) => {
  try {
    const nuevoProducto = await agregarProducto(product);
    return nuevoProducto;
  } catch (error) {
    throw new Error("Error al crear el producto: " + error.message);
  }
};


export const deleteProductService = async (id) => {
  try {
    await eliminarProducto(id);
    return true;
  } catch (error) {
    throw new Error("Error al eliminar el producto: " + error.message);
  }
};


export const editProductService = async (id, product) => {
  try {
    const productoActualizado = await actualizarProducto(id, product);
    return productoActualizado;
  } catch (error) {
    throw new Error("Error al actualizar el producto: " + error.message);
  }
};


export const getAllProductsService = async () => {
  try {
    const productos = await obtenerProductos();
    return productos;
  } catch (error) {
    throw new Error("Error al obtener los productos: " + error.message);
  }
};


export const getProductByIdService = async (id) => {
  try {
    const producto = await obtenerProducto(id);
    return producto;
  } catch (error) {
    throw new Error("Error al obtener el producto: " + error.message);
  }
};
