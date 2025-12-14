import { doc, setDoc, updateDoc } from "firebase/firestore";
import { db } from "../../../lib/firebase";

export default async function editBusinessData(
  values,
  type = "add",
  businessName
) {
  try {
    if (!businessName) {
      return false;
    }
    const businessRef = doc(db, `businesses/${businessName}`);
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
