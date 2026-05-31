import {
  collection,
  getDocs,
  addDoc,
  updateDoc,
  deleteDoc,
  doc,
} from "firebase/firestore";

import { db } from "./firebase";

const COLLECTION_NAME = "movies";

export const getMovies = async () => {
  const snapshot = await getDocs(collection(db, "movies"));

  return snapshot.docs.map((doc) => ({
    firestoreId: doc.id,
    ...doc.data(),
  }));
};

export const addMovie = async (movie) => {
  return await addDoc(collection(db, COLLECTION_NAME), movie);
};

export const updateMovie = async (id, movie) => {
  return await updateDoc(doc(db, COLLECTION_NAME, id), movie);
};

export const deleteMovie = async (id) => {
  return await deleteDoc(doc(db, COLLECTION_NAME, id));
};
