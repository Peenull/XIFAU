"use server";

import {
  collection,
  getDocs,
  limit,
  orderBy,
  query,
  startAfter,
  where,
} from "firebase/firestore";
import { db } from "../../../lib/firebase";

export const fetchProducts = async (
  businessName,
  category = "all",
  lastImageURL = null,
  range = 15
) => {
  try {
    const productsRef = collection(db, `businesses/${businessName}/products`);

    const queryConstraints = [
      ...(category && category !== "all"
        ? [where("category", "==", category)]
        : []),
      orderBy("imageURL"),
      limit(range),
    ];

    if (lastImageURL) {
      queryConstraints.push(startAfter(lastImageURL));
    }

    const q = query(productsRef, ...queryConstraints);
    const productsSnap = await getDocs(q);

    return productsSnap.docs.map((doc) => ({
      id: doc.id,
      businessName,
      ...doc.data(),
    }));
  } catch (error) {
    console.error("Error fetching products:", error);
    return [];
  }
};
