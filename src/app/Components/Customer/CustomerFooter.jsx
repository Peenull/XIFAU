// src/app/Components/BusinessPageFooterClient.jsx
"use client";

import { useContext } from "react";
import { BusinessDataStates } from "./BusinessDataProvider";
import { Loader, Mail, Phone, PhoneCall } from "react-feather";
import Link from "next/link";
import { FaWhatsapp } from "react-icons/fa";
import { profWord } from "@/app/functions/ProfWord";
import ShareSite from "../General/ShareSite";

export default function CustomerFooter() {
  const { currentBusinessData } = useContext(BusinessDataStates);

  if (!currentBusinessData) {
    return (
      <div className="flex items-center justify-center w-full">
        <Loader className="animate-spin" />{" "}
      </div>
    );
  }

  return (
    <footer className="bg-light dark:bg-dark text-secondary dark:text-gray-300 p-4 sm:px-8 mt-12">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 border-b border-light dark:border-dark pb-8 mb-2">
        <div className="col-span-1">
          <h3 className="text-xl font-bold text-foreground dark:text-background mb-4">
            {profWord(currentBusinessData.businessName, "all")}
          </h3>
          <p className="text-secondary dark:text-gray-400 mb-1">
            {currentBusinessData.description}
          </p>
          <div className="space-y-2">
            {currentBusinessData.phone && (
              <a
                href={`tel:${currentBusinessData.phone}`}
                className="flex items-center gap-2 hover:text-foreground dark:hover:text-background transition-colors"
              >
                <Phone size={18} /> {currentBusinessData.phone}
              </a>
            )}
          </div>
        </div>

        <div className="col-span-1 gap-3">
          <h3 className="text-xl font-bold text-foreground dark:text-background mb-2">
            Connect With Us
          </h3>
          {currentBusinessData?.businessNumber && (
            <a
              className="flex items-center gap-2 hover:text-foreground dark:hover:text-background transition-colors"
              href={`tel:${currentBusinessData.businessNumber}`}
            >
              <PhoneCall size={18} /> {currentBusinessData.businessNumber}
            </a>
          )}
          {currentBusinessData?.businessNumber && (
            <a
              className="flex items-center gap-2 hover:text-foreground dark:hover:text-background transition-colors"
              href={`https://wa.me/${currentBusinessData?.businessNumber}?text=Hello%20${currentBusinessData?.businessName}.`}
            >
              <FaWhatsapp size={18} /> {currentBusinessData.businessNumber}
            </a>
          )}
          {currentBusinessData?.email && (
            <a
              href={`mailto:${currentBusinessData.email}`}
              className="flex items-center gap-2 hover:text-foreground dark:hover:text-background transition-colors"
            >
              <Mail size={18} /> {currentBusinessData.email}
            </a>
          )}
        </div>

        <ShareSite business={currentBusinessData} bright />
      </div>

      <div className="max-w-6xl mx-auto text-center text-secondary dark:text-gray-500 text-sm">
        <p>&copy; {new Date().getFullYear()} XIFAU. All rights reserved.</p>
        <div className="mt-2 space-x-4">
          <Link
            href="/terms"
            className="hover:text-foreground dark:hover:text-background transition-colors"
          >
            Terms of Service
          </Link>
          <Link
            href="/privacy"
            className="hover:text-foreground dark:hover:text-background transition-colors"
          >
            Privacy Policy
          </Link>
          <Link
            href="/faq"
            className="hover:text-foreground dark:hover:text-background transition-colors"
          >
            FAQ
          </Link>
        </div>
      </div>
    </footer>
  );
}
