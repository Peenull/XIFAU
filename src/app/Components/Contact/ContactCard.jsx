"use client";
import { useContext, useEffect, useState } from "react";
import { FaWhatsapp } from "react-icons/fa";
import { PhoneCall } from "react-feather";
import { BusinessDataStates } from "../Customer/BusinessDataProvider";
import { profWord } from "@/app/functions/ProfWord";

export default function ContactCard({ name = false, product, businessName }) {
  const { currentBusinessData } = useContext(BusinessDataStates);
  const [url, setUrl] = useState("");

  useEffect(() => {
    if ((name, businessName)) {
      setUrl(
        `${window.location.origin}/${businessName}/${product.category}/${product.id}`
      );
    }
  }, [name, businessName, product]);

  const contactConfiguration = {
    whatsapp: `https://wa.me/${currentBusinessData?.businessNumber.slice(
      1
    )}?text=Hello%20${profWord(currentBusinessData?.businessName, "all")}\n ${
      name && `I am interested in the product: \n ${url}`
    } .`,
    phone: `tel:${currentBusinessData?.businessNumber}`,
  };

  return (
    <div
      className={`flex flex-col items-center w-full h-fit mx-auto p-4 rounded-xl ${
        name && "shadow-2xl bg-neutral-950"
      } mt-auto`}
    >
      {name && (
        <>
          <h2 className="text-2xl font-bold text-white mt-4">
            {profWord(currentBusinessData?.businessName, "all")}
          </h2>
          <p className="text-secondary dark:text-gray-400 mb-1">
            Contact about this Product.
          </p>
        </>
      )}

      {/* Inline WhatsApp + Call buttons */}
      <div className="flex items-center flex-col gap-3 text-white w-full">
        <a
          href={contactConfiguration.whatsapp}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center py-3 px-4 gap-3 bg-[#25D366] rounded-full font-bold text-white shadow-md hover:bg-[#1DA851] transition-colors duration-200 w-full"
        >
          <FaWhatsapp size={24} />
          <span>WhatsApp</span>
        </a>

        <a
          href={contactConfiguration.phone}
          className="flex items-center justify-center py-3 px-4 gap-3 bg-[#007BFF] rounded-full font-bold text-white shadow-md hover:bg-[#0056b3] transition-colors duration-200 w-full"
        >
          <PhoneCall size={24} />
          <span>Call</span>
        </a>
      </div>
    </div>
  );
}
