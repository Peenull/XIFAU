"use client";
import {
  clientSaveProduct,
  clientDeleteProduct,
  clientGetProduct,
} from "@/app/functions/IDB";
import React, { useState, useEffect } from "react";
import { Bookmark } from "react-feather";

function SaveProduct({ small = false, product, popup = false }) {
  const [isSaved, setIsSaved] = useState(false);

  useEffect(() => {
    const checkProductStatus = async () => {
      if (product) {
        const savedProduct = await clientGetProduct(
          "saved-products",
          product.id
        );
        setIsSaved(!!savedProduct);
      }
    };
    checkProductStatus();
  }, [product]);

  const saveOrUnsave = async (e) => {
    e.stopPropagation();
    if (isSaved) {
      await clientDeleteProduct("saved-products", product.id);
      setIsSaved(false);
    } else {
      await clientSaveProduct("saved-products", { ...product });
      setIsSaved(true);
    }
  };

  const baseClasses = "flex gap-2 font-semibold rounded-full";

  if (popup) {
    return (
      <button
        onClick={saveOrUnsave}
        className="w-full text-center py-1 flex justify-center"
      >
        <span className="inline-flex justify-center items-center gap-2 text-sm  hover:bg-neutral-900 w-full p-2">
          {isSaved ? (
            <Bookmark fill="#fff" size={16} />
          ) : (
            <Bookmark size={16} />
          )}
          {isSaved ? "Saved" : "Save"}
        </span>
      </button>
    );
  }

  if (small) {
    return (
      <button
        title={isSaved ? "Unsave" : "Save"}
        onClick={saveOrUnsave}
        className={`p-2 ${baseClasses}`}
      >
        {isSaved ? <Bookmark fill="#fff" size={16} /> : <Bookmark size={16} />}
      </button>
    );
  }

  return (
    <button
      title={isSaved ? "Unsave this Product" : "Save this Product with friends"}
      onClick={saveOrUnsave}
      className={`py-2 px-4 whitespace-nowrap flex items-center justify-center w-full mt-4 ${baseClasses} bg-neutral-950 hover:bg-neutral-900`}
    >
      {isSaved ? (
        <Bookmark fill="#fff" size={16} />
      ) : (
        <>
          <Bookmark size={16} />
        </>
      )}
      {isSaved ? "Saved" : "Save"}
    </button>
  );
}

export default SaveProduct;
