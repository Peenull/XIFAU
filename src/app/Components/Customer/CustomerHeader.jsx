"use client";
import { useContext } from "react";
import { BusinessDataStates } from "./BusinessDataProvider";
import Link from "next/link";
import { profWord } from "../../functions/ProfWord";
import MainMetaDataProvider from "./MainMetaDataProvider";

export default function CustomerHeader({ businessName, currentCategory }) {
  const { currentBusinessData } = useContext(BusinessDataStates);
  const hasCategories = currentBusinessData?.categories?.length > 0;

  return (
    <div className="sticky top-0 z-50 md:hidden bg-black">
      {hasCategories && (
        <div
          className={`flex items-center gap-2 overflow-x-auto whitespace-nowrap no-scrollbar p-2 border-b border-b-neutral-950`}
        >
          <Link
            href={`/${businessName}`}
            className={`px-10 py-1 my-1 rounded-full font-bold text-sm transition-colors duration-300 ${
              currentCategory === "all"
                ? "bg-[#3182CE] text-white"
                : "bg-[#aaaaaa22] text-white hover:bg-[#aaaaaa44]"
            }`}
          >
            All
          </Link>
          {currentBusinessData?.categories?.map((category) => (
            <Link
              key={category}
              href={`/${businessName}/${category}`}
              className={`px-10 py-1 my-1 rounded-full font-bold text-sm transition-colors duration-300 ${
                currentCategory === category
                  ? "bg-[#3182CE] text-white"
                  : "bg-[#aaaaaa22] text-white hover:bg-[#aaaaaa44]"
              }`}
            >
              {profWord(category)}
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
