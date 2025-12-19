"use client";
import React, { useContext, useRef, useState } from "react";
import ProductHeader from "./ProductHeader";
import { addProduct } from "@/app/functions/AddProduct";
import MultiAddCard from "./MultiAddCard";
import { States } from "../General/Director";
import { Image as ImageIcon } from "react-feather";

function AddProductsForm({ onClose, onProductAdded, business }) {
  const inputRef = useRef(null);
  const [previews, setPreviews] = useState(null);
  const [products, setProducts] = useState([]);

  const categories = business.categories;
  const { notify } = useContext(States);

  const handleFilesChanged = (event) => {
    const imagesArray = Array.from(event.target.files);
    const blobs = imagesArray.map((file) => URL.createObjectURL(file));
    setPreviews(blobs);
    setProducts(
      imagesArray.map((image, index) => ({
        name: "",
        price: "",
        description: "",
        chosenCategory: "general",
        imageFile: image,
        index,
      }))
    );
  };

  const removeOne = (index) => {
    setProducts(products.filter((product) => product.index !== index));
  };

  const addOne = async (product) => {
    const newProduct = await addProduct(
      product.name,
      product.price,
      product.description,
      product.chosenCategory,
      product.imageFile,
      categories,
      business
    );

    if (newProduct) {
      onProductAdded(newProduct, true);
      notify("Product added successfully", true, 1000);
      removeOne(product.index);
    }
  };

  return (
    <div className="fixed inset-0 bg-black flex flex-col items-center p-4 w-full md:pl-64 z-30 gap-2">
      {/* Header */}
      <ProductHeader onClose={onClose} headerText="Add Multiple Products" />

      {/* Content */}
      <div className="bg-gray-900 rounded-2xl p-4 max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-lg">
        {products.length > 0 ? (
          <>
            <div className="flex flex-col gap-4">
              {products.map((product, index) => (
                <div className="border-b border-gray-700 pb-4" key={index}>
                  <MultiAddCard
                    addOne={addOne}
                    previews={previews}
                    product={product}
                    products={products}
                    categories={categories}
                  />
                </div>
              ))}
            </div>

            {/* Add More Images */}
            <div className="flex my-6 w-full flex-col items-center justify-center">
              <input
                className="hidden"
                ref={inputRef}
                onChange={handleFilesChanged}
                type="file"
                multiple
                accept="image/*"
              />
              <button
                onClick={() => inputRef.current.click()}
                className="flex items-center gap-2 cursor-pointer bg-green-600 hover:bg-green-700 active:bg-green-500 font-semibold py-2 px-4 rounded-full text-white transition-colors"
                title="Select images"
              >
                <ImageIcon size={18} /> Select other Images
              </button>
            </div>
          </>
        ) : (
          /* Empty State */
          <div className="flex h-full w-full flex-col items-center justify-center text-gray-400 py-12">
            <ImageIcon size={40} className="mb-3 text-gray-500" />
            <p className="text-lg font-semibold">No products selected</p>
            <p className="text-sm text-gray-500 mb-4">
              Click below to upload product images
            </p>
            <input
              className="hidden"
              ref={inputRef}
              onChange={handleFilesChanged}
              type="file"
              multiple
              accept="image/*"
            />
            <button
              onClick={() => inputRef.current.click()}
              className="flex items-center gap-2 cursor-pointer bg-green-600 hover:bg-green-700 active:bg-green-500 font-semibold py-2 px-4 rounded-full text-white transition-colors"
              title="Select images"
            >
              <ImageIcon size={18} /> Select Images
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default AddProductsForm;
