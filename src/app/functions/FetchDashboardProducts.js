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

export const fetchDashboardProducts = async (
  businessName,
  category = "all",
  lastImageURL = null,
  range = 4
) => {
  let q;
  try {
    const productsRef = collection(db, `businesses/${businessName}/products`);

    const queryConstraints = [orderBy("imageURL"), limit(range)];
    if (category && category !== "all") {
      queryConstraints.splice(1, 0, where("category", "==", category));
    }
    if (lastImageURL) {
      queryConstraints.push(startAfter(lastImageURL));
    }

    q = query(productsRef, ...queryConstraints);
    const productsSnap = await getDocs(q);

    const products = productsSnap.docs.map((doc) => {
      const data = doc.data();
      const product = { id: doc.id, ...data, businessName };
      if (product.createdAt && product.createdAt.seconds) {
        product.createdAt = new Date(
          product.createdAt.seconds * 1000
        ).toISOString();
      }
      return product;
    });

    return products;
  } catch (error) {
    console.error(error);
    return null;
  }
};
