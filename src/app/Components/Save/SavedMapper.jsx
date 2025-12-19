"use client";
import { Masonry } from "react-plock";
import { ProductCard } from "../Customer/ProductCard";
import { Bookmark } from "react-feather";

export default function SavedMapper({ products, businessName }) {
  const businessSaved = products.filter(
    (product) => product.businessName === businessName
  );

  if (!businessSaved || businessSaved.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center h-[70vh] text-gray-400">
        <Bookmark size={40} className="mb-3 text-gray-500" />
        <p className="text-lg font-semibold">No saved products yet</p>
        <p className="text-sm text-gray-500 mt-1">
          Browse and save items to see them here.
        </p>
      </div>
    );
  }

  return (
    <div className="p-3">
      <Masonry
        items={businessSaved}
        config={{
          columns: [1, 2, 3, 4],
          gap: [16, 16, 16, 16],
          media: [300, 600, 900, 1200],
        }}
        render={(item) => <ProductCard product={item} key={item.id} />}
      />
    </div>
  );
}
