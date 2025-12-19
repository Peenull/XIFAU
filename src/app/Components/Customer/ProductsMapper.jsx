"use client";
import React, { useState, useEffect, useRef } from "react";
import { Masonry } from "react-plock";
import { ProductCard } from "./ProductCard";
import { fetchProducts } from "../../functions/FetchProducts";
import { ArrowUp, Loader } from "react-feather";

/**
 *
 * @returns {JSX.Element}
 */
const ProductsMapper = ({ initialProducts, category, businessName }) => {
  const [products, setProducts] = useState(initialProducts);
  const observingRef = useRef(null);
  const [loading, setLoading] = useState(false);
  const [stop, setStop] = useState(false);

  const range = 15;

  console.log(initialProducts);

  const loadMore = async () => {
    if (stop || loading) return;
    setLoading(true);
    try {
      const lastProduct = products[products.length - 1];
      const newProducts = await fetchProducts(
        businessName,
        category,
        lastProduct?.imageURL,
        range
      );
      if (!newProducts || newProducts.length === 0) {
        setStop(true);
        setLoading(false);
        return;
      }
      setProducts((prevProducts) => {
        return [...prevProducts, ...newProducts];
      });
      if (newProducts.length < range) setStop(true);
    } catch (error) {
      console.error(error);
    }

    setLoading(false);
  };

  useEffect(() => {
    setProducts(initialProducts);
    setLoading(false);
    setStop(false);
  }, [initialProducts, category]);

  useEffect(() => {
    if (stop) return;
    const observer = new IntersectionObserver(
      (entires) => {
        if (entires[0].isIntersecting && !loading && !stop) {
          loadMore();
        }
      },
      {
        rootMargin: "50px",
      }
    );
    observer.observe(observingRef.current);
    return () => observer.disconnect();
  }, [loading, stop, products]);
  console.log(stop);
  return (
    <div className="p-2.5">
      <Masonry
        items={products}
        config={{
          columns: [1, 2, 3, 4],
          gap: [12, 12, 12, 12],
          media: [300, 600, 9000, 1200],
        }}
        render={(item) => (
          <ProductCard
            product={item}
            key={item.id}
            businessName={businessName}
          />
        )}
      />
      <div className="flex items-center justify-center m-4" ref={observingRef}>
        {loading ? (
          <div className="flex items-center justify-center p-4">
            <div className="flex items-center gap-2 text-secondary dark:text-gray-400">
              <Loader className="animate-spin" />
              <span>Loading more...</span>
            </div>
          </div>
        ) : (
          stop && (
            <div className="text-center text-secondary dark:text-gray-500 py-8">
              <p className="text-lg">You've reached the end of the gallery.</p>
              <button
                onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                className="mt-2 text-primary text-neutral-500 bg-neutral-800 p-2 hover:underline border rounded-full "
              >
                <ArrowUp />
              </button>
            </div>
          )
        )}
      </div>
    </div>
  );
};

export default ProductsMapper;
