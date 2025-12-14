import React from "react";
import { FaWhatsapp } from "react-icons/fa";

function WhatsAppUI({ contact }) {
  return (
    <a
      href={contact}
      target="_blank"
      rel="noopener noreferrer"
      className="flex items-center justify-center py-3 px-4 gap-3 bg-[#25D366] rounded-full font-bold text-white shadow-md hover:bg-[#1DA851] transition-colors duration-200 w-full"
    >
      <FaWhatsapp size={24} />
      <span>WhatsApp</span>
    </a>
  );
}

export default WhatsAppUI;
