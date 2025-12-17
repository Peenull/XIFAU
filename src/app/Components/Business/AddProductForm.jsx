"use client";
import { useContext, useState } from "react";
import { States } from "../General/Director";
import ImageUploader from "../General/ImageUploader";
import EnterInput from "../General/EnterInput";
import { db } from "../../../../lib/firebase";
import { addDoc, collection } from "firebase/firestore";
import ProductHeader from "./ProductHeader";
import { addImage } from "@/app/functions/AddImage";
import ChoseCategory from "./ChoseCategory";
import editBusinessData from "@/app/functions/EditBusinessData";
import { UnProfWord } from "@/app/functions/UnProfWord";
import { profWord } from "@/app/functions/ProfWord";

export default function AddProductForm({ onClose, onProductAdded, business }) {
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [description, setDescription] = useState("");
  const [imageFile, setImageFile] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [chosenCategory, setChosenCategory] = useState("general");
  const categories = business.categories;

  const { notify } = useContext(States);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!imageFile) {
      notify("Please Select an Image.", false, 4000);
      return;
    }
    setIsLoading(true);

    const descriptionArray = description
      .split("\n")
      .filter((line) => line.trim() !== "");

    try {
      const { imagePath, imageURL } = await addImage(
        imageFile,
        business.businessName
      );

      const categoryRef = collection(
        db,
        `businesses/${business.businessName}/products`
      );

      const validCategory = UnProfWord(chosenCategory);
      const product = {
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

      if (typeof onProductAdded === "function") {
        onProductAdded(docRef.id, product);
      }

      onClose();
      notify(`Product Added to ${profWord(validCategory, "all")}.`, true, 3000);
    } catch (error) {
      notify(`Error: ${error.message}`, false, 6000);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black flex flex-col items-center justify-center p-4 w-full md:pl-64 z-30">
      <ProductHeader onClose={onClose} headerText={"Add new product"} />
      <div className="bg-black rounded-2xl p-2 max-w-2xl w-full max-h-[90vh] overflow-y-auto relative">
        <form
          onSubmit={handleSubmit}
          className="mt-4 rounded-lg space-y-2 transition-colors duration-300 flex flex-col w-full"
        >
          <ImageUploader
            caption={"Product Image"}
            onFileSelected={setImageFile}
          />

          <ChoseCategory
            currentCategory={chosenCategory}
            changeCurrentCategory={setChosenCategory}
            categories={categories}
          />

          <EnterInput
            label="Product Name (Optional):"
            value={name}
            setValue={setName}
            maxLength={40}
          />
          <EnterInput
            label="Price (Optional):"
            value={price}
            setValue={setPrice}
            maxLength={9}
          />
          <div>
            <label className="block text-sm font-medium mb-1 transition-colors duration-300">
              Description (Optional):
            </label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Enter details about the product. Each new line will be a separate point."
              className="w-full p-3 rounded-lg border focus:ring-2 focus:ring-primary focus:border-primary transition-colors duration-300 resize-none"
              rows={5}
            ></textarea>
          </div>
          <button
            type="submit"
            disabled={isLoading}
            className="w-full py-3 text-center font-bold text-lg  rounded-full bg-blue-600 hover:bg-blue-500 transition-colors duration-200 shadow-lg disabled:bg-blue-400 cursor-pointer"
          >
            {isLoading ? "Adding..." : "Add"}
          </button>
        </form>
      </div>
    </div>
  );
}
