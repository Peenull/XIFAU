"use client";

import { useContext } from "react";
import { BusinessDataStates } from "./BusinessDataProvider";
import { Loader, Mail, Phone, PhoneCall } from "react-feather";
import { FaWhatsapp } from "react-icons/fa";
import { profWord } from "@/app/functions/ProfWord";
import ShareSite from "../General/ShareSite";
import BusinessFooter from "../Business/BusinessFooter";

export default function CustomerFooter() {
  const { currentBusinessData } = useContext(BusinessDataStates);

  // Show loader if business data is not yet available
  if (!currentBusinessData) {
    return (
      <div className="flex items-center justify-center w-full">
        <Loader className="animate-spin" />
      </div>
    );
  }

  const { businessName, description, phone, businessNumber, email } =
    currentBusinessData;

  return (
    <footer className="bg-light dark:bg-dark text-secondary dark:text-gray-300 p-4 sm:px-8 mt-12">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 border-light dark:border-dark pb-8 mb-2">
        {/* Business Info */}
        <div>
          <h3 className="text-xl font-bold text-foreground dark:text-background mb-4">
            {profWord(businessName, "all")}
          </h3>
          {description && (
            <p className="text-secondary dark:text-gray-400 mb-1">
              {description}
            </p>
          )}
          {phone && (
            <a
              href={`tel:${phone}`}
              className="flex items-center gap-2 hover:text-foreground dark:hover:text-background transition-colors"
            >
              <Phone size={18} /> {phone}
            </a>
          )}
        </div>

        {/* Contact Links */}
        <div className="space-y-4">
          <h3 className="text-xl font-bold text-foreground dark:text-background mb-3">
            Connect With Us
          </h3>

          {businessNumber && (
            <>
              {/* Phone Call */}
              <a
                href={`tel:${businessNumber}`}
                className="flex items-center gap-3 px-4 py-3 rounded-lg shadow-sm bg-gradient-to-r from-gray-100 to-gray-200 dark:from-gray-800 dark:to-gray-700 hover:from-gray-200 hover:to-gray-300 dark:hover:from-gray-700 dark:hover:to-gray-600 transition-all duration-200"
              >
                <PhoneCall
                  size={20}
                  className="text-indigo-600 dark:text-indigo-400"
                />
                <span className="font-semibold text-foreground dark:text-background">
                  Call Us: {businessNumber}
                </span>
              </a>

              {/* WhatsApp */}
              <a
                href={`https://wa.me/${businessNumber}?text=Hello%20${businessName}.`}
                className="flex items-center gap-3 px-4 py-3 rounded-lg shadow-sm bg-gradient-to-r from-green-100 to-green-200 dark:from-green-800 dark:to-green-700 hover:from-green-200 hover:to-green-300 dark:hover:from-green-700 dark:hover:to-green-600 transition-all duration-200"
              >
                <FaWhatsapp
                  size={20}
                  className="text-green-600 dark:text-green-300"
                />
                <span className="font-semibold text-foreground dark:text-background">
                  WhatsApp: {businessNumber}
                </span>
              </a>
            </>
          )}

          {email && (
            <a
              href={`mailto:${email}`}
              className="flex items-center gap-3 px-4 py-3 rounded-lg shadow-sm bg-gradient-to-r from-blue-100 to-blue-200 dark:from-blue-800 dark:to-blue-700 hover:from-blue-200 hover:to-blue-300 dark:hover:from-blue-700 dark:hover:to-blue-600 transition-all duration-200"
            >
              <Mail size={20} className="text-blue-600 dark:text-blue-300" />
              <span className="font-semibold text-foreground dark:text-background">
                Email: {email}
              </span>
            </a>
          )}
        </div>

        {/* Share Component */}
      </div>
      <ShareSite business={currentBusinessData} bright />
      <BusinessFooter />
    </footer>
  );
}
