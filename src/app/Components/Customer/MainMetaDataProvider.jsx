import { profWord } from "@/app/functions/ProfWord";
import { useEffect } from "react";

function MainMetaDataProvider({ currentBusinessData }) {
  useEffect(() => {
    if (currentBusinessData) {
      document.title = `${profWord(currentBusinessData.businessName, "all")}`;
      const metaDescription = document.querySelector(
        `meta[name="description"]`
      );
      const favicon = document.querySelector(`link[rel="icon"]`);

      if (metaDescription) {
        metaDescription.textContent = currentBusinessData.description;
      }
      favicon.href = currentBusinessData?.logoURL;
    }
  }, [currentBusinessData]);
  return <div></div>;
}

export default MainMetaDataProvider;
