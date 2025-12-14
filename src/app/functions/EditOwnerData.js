import { doc, setDoc, updateDoc } from "firebase/firestore";
import { db } from "../../../lib/firebase";

export default async function editOwnerData(values, type = "add", ownerId) {
  try {
    if (!ownerId) {
      return false;
    }
    const businessRef = doc(db, `users/${ownerId}`);
    if (type == "add") {
      await setDoc(businessRef, values);
      return true;
    } else {
      await updateDoc(businessRef, values);
      return true;
    }
  } catch (error) {
    console.error(error);
    return false;
  }
}
