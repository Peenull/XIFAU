"use client";
import React, { useState, useRef } from "react";

// A placeholder icon for the add button
const PlusIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    fill="none"
    viewBox="0 0 24 24"
    strokeWidth={1.5}
    stroke="currentColor"
    className="w-8 h-8 text-secondary dark:text-gray-500"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M12 4.5v15m7.5-7.5h-15"
    />
  </svg>
);

export default function ImageUploader({ onFileSelected, imageURL, caption }) {
  const [imagePreview, setImagePreview] = useState(imageURL);
  const fileInputRef = useRef(null);

  const handleFileChange = (event) => {
    const file = event.target.files[0];
    if (file) {
      // Create a URL for the image preview
      const imageUrl = URL.createObjectURL(file);
      setImagePreview(imageUrl);

      // Pass the raw File object directly to the parent
      onFileSelected(file);
    }
  };

  const removeImage = () => {
    setImagePreview(null);
    // Also pass a null value back to the parent to signal the image has been removed
    onFileSelected(null);
    // Reset the file input value to allow the same file to be selected again
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const handleAddClick = () => {
    fileInputRef.current.click();
  };

  return (
    <div className="w-full p-4 bg-background border border-light dark:border-dark rounded-lg  mx-auto">
      <p className="text-lg font-medium text-secondary  mb-2 text-center">
        {caption}
      </p>
      <div className="grid grid-cols-1 gap-4 items-center justify-center">
        {imagePreview ? (
          <div className="relative aspect-square">
            <img
              src={imagePreview}
              alt="Preview"
              className="w-full h-full object-cover rounded-lg"
            />
            <button
              onClick={removeImage}
              className="absolute top-1 right-1 bg-black/50 text-white rounded-full p-2 text-xs hover:bg-black/70 transition-colors"
            >
              &#x2715;
            </button>
          </div>
        ) : (
          <div
            onClick={handleAddClick}
            className="relative aspect-square flex items-center justify-center border-2 border-dashed border-secondary dark:border-dark rounded-lg cursor-pointer hover:bg-light dark:hover:bg-dark transition-colors"
          >
            <PlusIcon />
          </div>
        )}
      </div>
      <input
        type="file"
        accept="image/*"
        ref={fileInputRef}
        onChange={handleFileChange}
        name="image"
        className="hidden"
      />
    </div>
  );
}
