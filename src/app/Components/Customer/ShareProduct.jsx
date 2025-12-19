"use client";
import { useContext } from "react";
import { Share2 } from "react-feather";
import { States } from "../General/Director";
import { profWord } from "@/app/functions/ProfWord";

export default function ShareProduct({
  product,
  small = false,
  popup = false,
  businessName,
}) {
  const { notify } = useContext(States);

  const shareProduct = () => {
    const url = `${window.location.origin}/${businessName}/${product.category}/${product.id}`;
    if (navigator.share) {
      navigator
        .share({
          title: profWord(product.name),
          text: `${profWord(product.name)}\n\n ${product.description.map(
            (d) => ` ${profWord(d)}`
          )}`,
          url: url,
        })
        .catch((error) => {
          if (error.name !== "AbortError") {
            notify("Error sharing product.", false, 2000);
          }
        });
    } else {
      navigator.clipboard.writeText(url);
      notify("Link copied to clipboard!", true, 2000);
    }
  };

  const baseClasses =
    "flex items-center justify-center gap-2 font-semibold transition-colors duration-200 rounded-full";

  if (popup) {
    return (
      <button onClick={shareProduct} className="w-full py-1">
        <span className="inline-flex justify-center items-center gap-2 text-sm hover:bg-neutral-900 w-full p-2">
          <Share2 size={16} /> Share
        </span>
      </button>
    );
  }

  if (small) {
    return (
      <button
        title="Share this Product"
        onClick={(e) => {
          e.stopPropagation();
          shareProduct();
        }}
        className={`p-2 ${baseClasses} bg-neutral-800/50 hover:bg-gray-700/80`}
      >
        <Share2 size={16} />
      </button>
    );
  }

  return (
    <button
      title="Share this Product with friends"
      onClick={(e) => {
        e.stopPropagation();
        shareProduct();
      }}
      className={`py-2 px-4 w-full mt-4 whitespace-nowrap flex items-center justify-center gap-2 -2 ${baseClasses} bg-neutral-950 hover:bg-neutral-900`}
    >
      <Share2 size={16} /> Share
    </button>
  );
}
