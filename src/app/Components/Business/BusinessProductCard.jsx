"use client";
import DeleteProduct from "./DeleteProduct";
import ShareProduct from "../Customer/ShareProduct";
import EditProduct from "./EditProduct";
import Image from "next/image";

export default function BusinessProductCard({
  product,
  onCardClick,
  businessName,
  category,
  notify,
  onClose,
  onProductDeleted,
  handleEdit,
}) {
  return (
    <div className="rounded-lg  border border-neutral-950 overflow-hidden transform hover:-translate-y-1 transition-shadow hover:shadow-lg">
      <div
        onClick={() => onCardClick(product)}
        className="cursor-pointer flex flex-col h-full"
      >
        <div className="w-full h-52 bg-neutral-800 flex items-center justify-center overflow-hidden">
          <Image
            height={200}
            width={200}
            src={product.imageURL}
            alt={product.name || "Image"}
            className="w-full h-full object-cover"
          />
        </div>
        <div className="flex-1 p-2 flex flex-col justify-between bg-neutral-950/50">
          <div>
            <h3 className="font-semibold text-lg line-clamp-2  text-white">
              {product.name || "Untitled Product"}
            </h3>
            {product.price && (
              <p className="font-semibold text-indigo-400 text-sm">
                FCFA {product.price}
              </p>
            )}
          </div>
          <div className="flex items-center justify-between mt-4 gap-2">
            <div className="flex items-center gap-2">
              <ShareProduct
                product={product}
                businessName={businessName}
                small={true}
              />
              <EditProduct handleEdit={handleEdit} product={product} small />
            </div>
            <DeleteProduct
              small={true}
              businessName={businessName}
              category={category}
              product={product}
              notify={notify}
              onClose={onClose}
              onProductDeleted={onProductDeleted}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
