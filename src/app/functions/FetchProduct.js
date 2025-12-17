"use server";

import { doc, getDoc } from "firebase/firestore";
import { db } from "../../../lib/firebase";

// Normal Firestore fetch
export async function fetchProduct(businessName, productId) {
  try {
    const productRef = doc(
      db,
      `businesses/${businessName}/products/${productId}`
    );
    const productSnap = await getDoc(productRef);

    if (!productSnap.exists()) {
      return null;
    }

    const data = productSnap.data();
    const product = {
      id: productSnap.id,
      businessName,
      ...data,
    };

    if (product.createdAt?.toDate) {
      product.createdAt = product.createdAt.toDate().toISOString();
    }

    return product;
  } catch (error) {
    console.error("Error fetching product:", error);
    return null;
  }
}
