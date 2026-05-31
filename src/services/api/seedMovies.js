import { collection, getDocs, addDoc } from "firebase/firestore";

import { db } from "./firebase";
import { INITIAL_MEDIA_DATA } from "../../data/mediaData";

export const seedMovies = async () => {
  const snapshot = await getDocs(collection(db, "movies"));

  if (!snapshot.empty) {
    alert("Collection movies sudah berisi data.");

    return;
  }

  for (const movie of INITIAL_MEDIA_DATA) {
    const { id, ...movieData } = movie;

    await addDoc(collection(db, "movies"), movieData);
  }

  console.log("Upload selesai");
};
