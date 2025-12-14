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

    // Convert Firestore Timestamp to ISO string if present
    if (product.createdAt?.toDate) {
      product.createdAt = product.createdAt.toDate().toISOString();
    }

    return product;
  } catch (error) {
    console.error("Error fetching product:", error);
    return null;
  }
}

// In-memory cache for one request lifecycle
const productCache = new Map();

export async function fetchProductCached(businessName, productId) {
  const key = `${businessName}-${productId}`;
  if (!productCache.has(key)) {
    productCache.set(key, fetchProduct(businessName, productId));
  }
  return productCache.get(key);
}
