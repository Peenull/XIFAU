"use client";
import React, { useState, useEffect, useRef } from "react";
import BusinessProductCard from "./BusinessProductCard";
import { ArrowUp, Edit, Loader, Share2, Trash2 } from "react-feather";
import NoProducts from "../Notification/NoProducts";
import { fetchDashboardProducts } from "@/app/functions/FetchDashboardProducts";

const BusinessProductsMapper = ({
  products,
  setProducts,
  category,
  businessName,
  notify,
  onCardClick,
  onClose,
  onProductDeleted,
  handleEdit,
  categories,
  range,
  fetching,
}) => {
  const observingRef = useRef(null);
  const [loading, setLoading] = useState(false);
  const [stop, setStop] = useState({});

  const loadMore = async () => {
    if (stop[category] || loading) return;
    setLoading(true);
    try {
      const lastProduct = products[products.length - 1];
      const newProducts = await fetchDashboardProducts(
        businessName,
        category,
        lastProduct?.imageURL,
        range
      );
      if (!newProducts || newProducts.length === 0) {
        setStop((prev) => ({ ...prev, [category]: true }));
        setLoading(false);
        return;
      }
      setProducts((prev) => ({
        ...prev,
        [category]: [...(prev[category] || []), ...newProducts],
      }));
      if (newProducts.length < range)
        setStop((prev) => ({ ...prev, [category]: true }));
    } catch (error) {
      console.error(error);
    }
    setLoading(false);
  };

  useEffect(() => {
    if (stop[category]) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !loading && !stop[category]) {
          loadMore();
        }
      },
      { rootMargin: "500px" }
    );
    if (observingRef.current) observer.observe(observingRef.current);
    return () => observer.disconnect();
  }, [loading, stop[category], products]);

  useEffect(() => {
    if (!categories) return;

    categories.map((cat) => {
      setStop((prev) => ({
        ...prev,
        [cat]: true ? true : false,
      }));
    });
  }, [category]);

  return (
    <div className="grid grid-cols-1 min-[400px]:grid-cols-2 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-6 mt-6">
      {fetching && (
        <div key={"fetching"} className="rounded-lg shadow-2xl ">
          <div className="cursor-pointer flex flex-col h-full rounded-2xl ">
            <div className="w-full h-48 flex items-center justify-center overflow-hidden transition-colors duration-300 bg-neutral-900 rounded-tr-lg rounded-tl-lg animate-pulse">
              <div className="w-full h-full object-contain rounded-t-2xl"></div>
            </div>
            <div className="flex-1 p-2 flex flex-col justify-between bg-neutral-950/50 shadow-lg rounded-br-lg rounded-bl-lg">
              <div>
                <h3 className="font-semibold text-lg line-clamp-2 mb-1 truncate bg-neutral-700 h-2 rounded-md"></h3>
                <p className="font-medium text-neutral-700 text-sm truncate bg-neutral-800 h-1 rounded-md w-[50%]"></p>
              </div>
              <div className="flex items-center justify-between mt-4 gap-2">
                <div className="flex items-center gap-2">
                  <button
                    className={`p-2 "flex items-center justify-center gap-2 font-semibold transition-colors duration-200 rounded-full" bg-neutral-800/50  rounded-full`}
                  >
                    <Share2 opacity={0} size={16} />
                  </button>
                  <button
                    className={`p-2 flex items-center justify-center gap-2 font-semibold transition-colors duration-200 rounded-full bg-neutral-800/50 `}
                  >
                    <Edit opacity={0} size={16} />
                  </button>
                </div>

                <button className="text-danger hover:text-red-500 bg-neutral-800/50  p-2 rounded-full transition-colors">
                  <Trash2 opacity={0} size={18} />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
      {products && products.length > 0 ? (
        products.map((prod) => (
          <BusinessProductCard
            key={prod.id}
            product={prod}
            onCardClick={onCardClick}
            businessName={businessName}
            category={category}
            notify={notify}
            onClose={onClose}
            onProductDeleted={onProductDeleted}
            handleEdit={handleEdit}
          />
        ))
      ) : (
        <div className="col-span-full text-center py-12">
          <NoProducts category={category} message={"Please add Products."} />
        </div>
      )}
      <div
        className="flex items-center justify-center m-4 col-span-full"
        ref={observingRef}
      >
        {loading ? (
          <div className="flex items-center justify-center p-4">
            <div className="flex items-center gap-2 text-neutral-400">
              <Loader className="animate-spin" />
              <span>Loading more...</span>
            </div>
          </div>
        ) : (
          stop[category] &&
          products.length > 0 && (
            <div className="text-center text-neutral-400 py-8">
              <p className="text-lg font-semibold">
                You've reached the end of the gallery.
              </p>
              {products[category]?.length > 6 && (
                <button
                  onClick={() =>
                    window.scrollTo({ top: 0, behavior: "smooth" })
                  }
                  className="mt-3 inline-flex items-center gap-2 px-3 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-full shadow"
                >
                  <ArrowUp />
                  Back to top
                </button>
              )}
            </div>
          )
        )}
      </div>
    </div>
  );
};

export default BusinessProductsMapper;
