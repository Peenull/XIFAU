import Link from "next/link";
import { memo } from "react";
import OptionsMenu from "../General/OptionsMenu";
import Image from "next/image";

export const ProductCard = memo(({ product }) => {
  const handleImageError = (e) => {
    e.target.onerror = null;
    e.target.className =
      "w-full h-full object-contain bg-neutral-800 text-neutral-500";
  };

  const options = ["share", "save"];

  return (
    <div className="rounded-xl overflow-hidden drop-shadow-lg bg-neutral-950  relative">
      <Link
        href={`/${product.businessName}/${
          product.category === "all" ? "product" : product.category
        }/${product.id}`}
        className="block w-full"
      >
        <div className="w-full min-h-[150px] bg-background flex items-center justify-center overflow-hidden transition-colors duration-300">
          {/* Image container with background and min-height */}
          <Image
            height={200}
            width={200}
            loading="lazy"
            src={product.imageURL}
            alt={product.name || "Design Image"}
            className="w-full h-auto object-contain"
            onError={handleImageError}
          />
        </div>
      </Link>

      {(product.name || product.price) && (
        <div className="p-2 space-y-1">
          {product.name && (
            <h3 className="font-semibold text-lg text-foreground line-clamp-2 transition-colors duration-300 truncate">
              {product.name}
            </h3>
          )}

          {product.price && (
            <p className="text-neutral-400 text-sm truncate">
              Price: FCFA {product.price}
            </p>
          )}
        </div>
      )}
      <div className="flex items-center justify-end p-1 absolute bottom-0 right-0">
        <OptionsMenu options={options} product={product} />
      </div>
    </div>
  );
});
