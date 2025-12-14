import React from "react";
import { Facebook } from "react-feather";

function FacebookUI({ contact }) {
  return (
    <a
      href={contact}
      target="_blank"
      rel="noopener noreferrer"
      className="flex items-center justify-center py-3 px-4 gap-3 bg-[#1877F2] rounded-full font-bold text-white shadow-md hover:bg-[#145DBF] transition-colors duration-200 w-full"
    >
      <Facebook size={24} />
      <span>Facebook</span>
    </a>
  );
}

export default FacebookUI;
