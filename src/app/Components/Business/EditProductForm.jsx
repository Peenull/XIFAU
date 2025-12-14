"use client";
import { useContext, useState } from "react";
import { States } from "../General/Director";
import ImageUploader from "../General/ImageUploader";
import EnterInput from "../General/EnterInput";
import {
  deleteObject,
  getDownloadURL,
  ref,
  uploadBytesResumable,
} from "firebase/storage";
import { storage, auth, db } from "../../../../lib/firebase";
import { doc, updateDoc } from "firebase/firestore";
import { profWord } from "@/app/functions/ProfWord";
import { ArrowLeft, X } from "react-feather";
import ProductHeader from "./ProductHeader";
import { addImage } from "@/app/functions/AddImage";
import { removeImage } from "@/app/functions/RemoveImage";

export default function EditProductForm({
  product,
  onClose,
  businessName,
  onProductEdited,
}) {
  const [name, setName] = useState(product.name);
  const [price, setPrice] = useState(product.price);
  const category = product.category;
  const [description, setDescription] = useState(
    product.description.join("\n")
  );
  const [imageFile, setImageFile] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  const { notify } = useContext(States);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const newProperties = {
        name,
        price,
      };
      const changedProperties = {};

      for (let newProp in newProperties) {
        if (newProperties[newProp] !== product[newProp]) {
          changedProperties[newProp] = newProperties[newProp];
        }
      }

      if (imageFile) {
        const returnedImageProp = await addImage(imageFile, businessName);
        await removeImage(product.imagePath);
        changedProperties["imageURL"] = returnedImageProp.imageURL;
        changedProperties["imagePath"] = returnedImageProp.imagePath;
      }

      const descriptionArray = description
        .split("\n")
        .filter((line) => line.trim() !== "");

      const productRef = doc(
        db,
        `businesses/${businessName}/products/${product.id}`
      );

      await updateDoc(productRef, {
        ...changedProperties,
        description: descriptionArray,
      });

      onProductEdited(product.id, category);
      onClose();
      notify("Product Updated.", true, 3000);
    } catch (error) {
      notify(`Error: ${error.message} here`, false, 6000);
      console.error(error);
    }

    setIsLoading(false);
  };

  return (
    <div className="fixed inset-0 bg-black  items-center justify-center p-4 flex flex-col md:pl-62">
      <ProductHeader headerText={`Edit: ${product.id}`} onClose={onClose} />
      <div className="bg-black rounded-2xl p-2 max-w-2xl w-full max-h-[90vh] overflow-y-auto relative">
        <ImageUploader
          onFileSelected={setImageFile}
          imageURL={product.imageURL}
        />
        <form
          onSubmit={handleSubmit}
          className="mt-4 rounded-lg space-y-6 px-2"
        >
          <EnterInput
            label="Product Name:"
            value={name}
            setValue={setName}
            maxLength={40}
          />
          <EnterInput
            label="Price:"
            value={price}
            setValue={setPrice}
            maxLength={9}
          />
          <div>
            <label className="block text-sm font-medium text-foreground dark:text-light mb-1 transition-colors duration-300">
              Description (Optional):
            </label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Enter details about the product. Each new line will be a separate point."
              className="w-full p-3 border rounded-lg resize-none"
              rows={5}
            ></textarea>
          </div>
          <button
            type="submit"
            disabled={isLoading}
            className="w-full py-3 px-6 text-center font-bold text-lg text-white bg-blue-700 hover:bg-blue-600 cursor-pointer rounded-full transition-colors duration-200 shadow-lg disabled:bg-blue-400"
          >
            {isLoading ? "Updating..." : "Update Product"}
          </button>
        </form>
      </div>
    </div>
  );
}
