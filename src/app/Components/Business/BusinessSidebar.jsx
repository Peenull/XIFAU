"use client";
import { profWord } from "../../functions/ProfWord";
import VisitBusinessSite from "./VisitBusinessSite";
import ShareSite from "../General/ShareSite";
import VisitDashboard from "./VisitDashboard";
import Image from "next/image";

function BusinessSidebar({ category, setCategory, business, dispatch }) {
  return (
    <aside className="fixed top-0 left-0 z-40 w-64 h-screen bg-gradient-to-b from-black via-neutral-900 to-neutral-800 text-white p-4 flex flex-col border-r border-gray-700">
      <div className="flex flex-col h-full overflow-y-auto w-full">
        {/* Branding */}
        <div className="flex flex-col items-center mb-6 gap-3">
          {business?.logoURL && (
            <Image
              height={200}
              width={200}
              loading="lazy"
              src={business?.logoURL}
              alt={`${business?.businessName} logo`}
              className="w-16 h-16 rounded-full object-cover border shadow-md"
            />
          )}
          <h1 className="text-xl font-semibold text-center">
            {profWord(business?.businessName, "all")}
          </h1>
        </div>
        <div className="flex flex-col gap-2 w-full">
          {" "}
          <button
            onClick={() => dispatch({ type: "OPEN_ADD_PRODUCT_FORM" })}
            className="py-2 px-6 rounded-md font-bold text-sm sm:text-lg bg-indigo-600 hover:bg-indigo-500 transition-colors w-full shadow-md"
          >
            Add One
          </button>
          <button
            onClick={() => dispatch({ type: "OPEN_ADD_PRODUCTS_FORM" })}
            className="py-2 px-6 rounded-md font-bold text-sm sm:text-lg bg-indigo-600 hover:bg-indigo-500 transition-colors w-full shadow-md"
          >
            Add Multiple
          </button>{" "}
        </div>
        {/* Categories */}
        <hr className="border-neutral-700 my-4" />
        <h2 className="text-lg font-semibold mb-2">Categories</h2>
        <ul className="space-y-2">
          <li>
            <p
              onClick={() => setCategory("all")}
              className={`cursor-pointer p-2 rounded-lg ${
                category === "all"
                  ? "bg-gray-700 font-semibold"
                  : "hover:bg-gray-800"
              }`}
            >
              All
            </p>
          </li>
          {business?.categories?.map((selectCategory) => (
            <li key={selectCategory}>
              <p
                onClick={() => setCategory(selectCategory)}
                className={`cursor-pointer p-2 rounded-lg ${
                  category === selectCategory
                    ? "bg-gray-700 font-semibold"
                    : "hover:bg-gray-800"
                }`}
              >
                {profWord(selectCategory)}
              </p>
            </li>
          ))}
        </ul>
        {/* Actions */}
        <div className="flex flex-col gap-2 w-full mt-4">
          <VisitBusinessSite businessName={business?.businessName} />
          <ShareSite business={business} />
          <VisitDashboard />
        </div>
      </div>
    </aside>
  );
}

export default BusinessSidebar;
