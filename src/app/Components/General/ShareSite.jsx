"use client";
import { useState, useEffect, useContext } from "react";
import { Share2 } from "react-feather";
import { States } from "./Director";
import { profWord } from "@/app/functions/ProfWord";

export default function ShareSite({ business, bright = false }) {
  const [url, setUrl] = useState("");
  const { notify } = useContext(States);

  useEffect(() => {
    if (business) {
      setUrl(`${window.location.origin}/${business.businessName}`);
    }
  }, [business]);

  const shareSite = () => {
    if (window.navigator.share) {
      navigator
        .share({
          title: profWord(business.businessName, "all"),
          text: `${profWord(business.businessMotto, "all")} \n\n ${
            business.description
          } \n\nIXI.`,
          url,
        })
        .catch((error) => {
          if (error.name !== "AbortError") {
            notify("Error sharing link.", false, 2000);
          } else {
            notify("User canceled sharing.", false, 2000);
          }
        });
    } else {
      navigator.clipboard.writeText(url);
      notify("Link copied to clipboard!", true, 2000);
    }
  };

  // Bright mode button
  if (bright) {
    return (
      <button
        title="Share this site with friends."
        onClick={shareSite}
        className="flex items-center gap-2 bg-blue-600 text-white font-semibold py-2 px-4 rounded-full cursor-pointer hover:bg-blue-500 active:bg-blue-700 transition-colors"
      >
        <Share2 size={18} /> <span>Share Website</span>
      </button>
    );
  }

  // Default mode button
  return (
    <button
      title="Share this site with friends."
      onClick={shareSite}
      className="flex items-center gap-2 border border-gray-500 rounded-full py-2 px-4 bg-neutral-800/50 text-gray-200 hover:bg-gray-700/80 transition-colors whitespace-nowrap"
    >
      <Share2 size={18} /> <span>Share</span>
    </button>
  );
}
