import { db } from "../../../lib/firebase";
import { getDocs, query, where, collection } from "firebase/firestore";

export const getBusiness = async (id) => {
  const businessCheckRef = collection(db, "businesses");
  const q = query(businessCheckRef, where("ownerId", "==", id));
  const docsSnap = await getDocs(q);

  if (docsSnap?.docs[0]) {
    return docsSnap.docs[0].data();
  }
  return null;
};
