import React from "react";
import { auth } from "../../../../lib/firebase";
import { profWord } from "../../functions/ProfWord";
import ShareProduct from "../Customer/ShareProduct";
import DeleteProduct from "./DeleteProduct";
import EditProduct from "./EditProduct";
import ProductHeader from "./ProductHeader";
import Image from "next/image";

const BusinessViewProduct = ({
  category,
  product,
  onClose,
  handleEdit,
  onProductDeleted,
  businessName,
}) => {
  return (
    <div className="fixed inset-0 flex flex-col items-center justify-center bg-black md:pl-64 z-30">
      <ProductHeader
        headerText={`${product.id} / ${profWord(product.category, "all")}`}
        onClose={onClose}
      />
      <div className="md:rounded-2xl p-2 h-screen w-full md:max-h-[90vh] overflow-y-auto relative shadow-xl transition-colors duration-30 bg-black ">
        <div className="flex flex-col md:flex-row gap-8">
          <Image
            height={400}
            width={400}
            loading="lazy"
            src={product.imageURL}
            alt={product.name}
            className="md:rounded-lg rounded-md w-full h-auto object-cover shadow-lg md:w-1/2"
          />
          <div className="md:w-1/2 flex flex-col space-y-4">
            <h2 className="text-lg sm:text-2xl font-bold">
              {product.name || "Untitled Product"}
            </h2>
            {product.price && (
              <p className="text-md sm:text-lg font-semibold truncate text-neutral-300">
                FCFA {product.price}
              </p>
            )}
            {product.description && product.description.length > 0 && (
              <div>
                <h4 className="text-lg font-semibold mb-2">Description</h4>
                <ul className="list-disc list-inside space-y-1 text-foreground dark:text-gray-400">
                  {product.description.map((line, index) => (
                    <li key={index}>{profWord(line)}</li>
                  ))}
                </ul>
              </div>
            )}
            <div className="flex-grow"></div> {/* Spacer */}
            <div className="flex flex-col gap-4 w-full pt-4 items-center justify-between">
              <ShareProduct
                product={product}
                businessId={auth.currentUser.uid}
                category={category}
                businessName={businessName}
              />
              <div className=" w-full flex items-center justify-around sm:flex-col gap-2">
                <EditProduct handleEdit={handleEdit} product={product} />

                <DeleteProduct
                  businessName={businessName}
                  onClose={onClose}
                  product={product}
                  onProductDeleted={onProductDeleted}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BusinessViewProduct;
