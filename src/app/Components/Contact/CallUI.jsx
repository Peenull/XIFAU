import React from "react";
import { PhoneCall } from "react-feather";

function CallUI({ contact }) {
  return (
    <a
      href={contact}
      className="flex items-center justify-center py-3 px-4 gap-3 bg-[#007BFF] rounded-full font-bold text-white shadow-md hover:bg-[#0056b3] transition-colors duration-200 w-full"
    >
      <PhoneCall size={24} />
      <span>Call</span>
    </a>
  );
}

export default CallUI;
