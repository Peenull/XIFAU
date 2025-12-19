import React, { useState } from "react";
import ChoseCategory from "./ChoseCategory";
import EnterInput from "../General/EnterInput";

function MultiAddCard({ product, addOne, products, previews, categories }) {
  const [name, setName] = useState(products[product.index].name);
  const [price, setPrice] = useState(products[product.index].price);
  const [chosenCategory, setChosenCategory] = useState(
    products[product.index].chosenCategory
  );
  const [description, setDescription] = useState(
    products[product.index].description
  );

  const imageFile = product.imageFile;

  return (
    <div>
      <div className="relative aspect-square">
        <img
          src={previews[product.index]}
          alt="Preview"
          className="w-full h-full object-cover rounded-lg"
        />
      </div>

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
        onClick={() =>
          addOne({
            name,
            price,
            chosenCategory,
            imageFile,
            description,
            index: product.index,
          })
        }
        className="w-full py-3 text-center font-bold text-lg  rounded-full bg-blue-600 hover:bg-blue-500 transition-colors duration-200 shadow-lg disabled:bg-blue-400 cursor-pointer"
      >
        Add
      </button>
    </div>
  );
}

export default MultiAddCard;
