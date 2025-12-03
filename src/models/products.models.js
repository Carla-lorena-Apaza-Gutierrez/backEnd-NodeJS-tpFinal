import { db } from "../config/firebase.js";
import {
  collection,
  getDocs,
  getDoc,
  addDoc,
  updateDoc,
  deleteDoc,
  doc,
} from "firebase/firestore";

const COLLECTION_NAME = "products";

export const obtenerProductos = async () => {
  const colRef = collection(db, COLLECTION_NAME);
  const snapshot = await getDocs(colRef);

  return snapshot.docs.map((d) => ({
    id: d.id,
    ...d.data(),
  }));
};

export const obtenerProducto = async (id) => {
  const docRef = doc(db, COLLECTION_NAME, id);
  const snapshot = await getDoc(docRef);

  if (!snapshot.exists()) return null;

  return { id: snapshot.id, ...snapshot.data() };
};

export const agregarProducto = async (product) => {
  const colRef = collection(db, COLLECTION_NAME);
  const docRef = await addDoc(colRef, product);
  const snapshot = await getDoc(docRef);

  return { id: docRef.id, ...snapshot.data() };
};

export const actualizarProducto = async (id, product) => {
  const docRef = doc(db, COLLECTION_NAME, id);
  await updateDoc(docRef, product);
  const snapshot = await getDoc(docRef);

  return { id: snapshot.id, ...snapshot.data() };
};

export const eliminarProducto = async (id) => {
  const docRef = doc(db, COLLECTION_NAME, id);
  await deleteDoc(docRef);
};
