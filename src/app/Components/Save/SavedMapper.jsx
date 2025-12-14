"use client";
import { Masonry } from "react-plock";
import { ProductCard } from "../Customer/ProductCard";

/**
 *
 * @returns {JSX.Element}
 */
export default function SavedMapper({ products, businessName }) {
  const businessSaved = products.filter((product) => {
    if (product.businessName == businessName) {
      return product;
    }
  });
  console.log(businessSaved);
  return (
    <div className="p-1.5">
      <Masonry
        items={businessSaved}
        config={{
          columns: [1, 2, 3, 4],
          gap: [12, 12, 12, 12],
          media: [300, 600, 9000, 1200],
        }}
        render={(item) => <ProductCard product={item} key={item.id} />}
      />
    </div>
  );
}
