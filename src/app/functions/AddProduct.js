import { addDoc, collection } from "firebase/firestore";
import { UnProfWord } from "./UnProfWord";
import { db } from "../../../lib/firebase";
import { addImage } from "./AddImage";
import editBusinessData from "./EditBusinessData";

export async function addProduct(
  name,
  price,
  description,
  chosenCategory,
  imageFile,
  categories,
  business
) {
  try {
    const descriptionArray = description
      .split("\n")
      .filter((line) => line.trim() !== "");

    const { imagePath, imageURL } = await addImage(
      imageFile,
      business.businessName
    );

    const categoryRef = collection(
      db,
      `businesses/${business.businessName}/products`
    );

    const validCategory = UnProfWord(chosenCategory);
    let product = {
      name,
      price,
      description: descriptionArray,
      imageURL,
      imagePath,
      category: validCategory,
      createdAt: Date.now(),
    };
    const docRef = await addDoc(categoryRef, product);

    if (!categories.includes(validCategory) && validCategory !== "all") {
      await editBusinessData(
        { categories: [...categories, validCategory] },
        "update",
        business.businessName
      );
    }
    console.log(product);

    return { id: docRef.id, ...product };
  } catch (error) {
    return null;
  }
}
