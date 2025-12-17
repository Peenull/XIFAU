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
          url: url,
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
  if (bright) {
    return (
      <button
        title="Share this site with friends."
        onClick={shareSite}
        className="bg-blue-600 flex items-center justify-center py-2 px-4 rounded-full cursor-pointer  gap-2 font-bold hover:bg-blue-500 active:bg-blue-700"
      >
        <Share2 size={16} /> Share Website
      </button>
    );
  }

  return (
    <button
      title="Share this site with friends."
      onClick={shareSite}
      className="flex items-center justify-center gap-2 border rounded-full py-0.5 px-4  bg-neutral-800/50 hover:bg-gray-700/80  transition-colors whitespace-nowrap w-full"
    >
      <Share2 size={16} />
    </button>
  );
}
