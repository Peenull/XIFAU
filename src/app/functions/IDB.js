import { openDB } from "idb";

const DB_NAME = "xifau";
const DB_VERSION = 1;

// List of all object stores your application will use
const STORES = ["saved-products", "viewed-products"];

async function getDb() {
  return openDB(DB_NAME, DB_VERSION, {
    upgrade(db) {
      // Loop through all required stores and create them if they don't exist
      STORES.forEach((storeName) => {
        if (!db.objectStoreNames.contains(storeName)) {
          db.createObjectStore(storeName, {
            keyPath: "id",
            autoIncrement: false,
          });
        }
      });
    },
  });
}

// Function to save a product
export async function clientSaveProduct(store, product) {
  const db = await getDb();
  await db.put(store, product);
}

// Function to get a single product by its ID
export async function clientGetProduct(store, id) {
  const db = await getDb();
  return db.get(store, id);
}

// Function to get all products
export async function clientGetProducts(store) {
  const db = await getDb();
  return db.getAll(store);
}

// Function to delete a product by its id
export async function clientDeleteProduct(store, id) {
  const db = await getDb();
  await db.delete(store, id);
}
