"use client";
import { useContext, useEffect } from "react";
import { motion } from "framer-motion";
import ContactCard from "../Contact/ContactCard";
import { BusinessDataStates } from "./BusinessDataProvider";
import { profWord } from "@/app/functions/ProfWord";
import MainMetaDataProvider from "./MainMetaDataProvider";

export default function BusinessHeroSection() {
  const { currentBusinessData } = useContext(BusinessDataStates);

  // Skeleton loader when data is not yet available
  if (!currentBusinessData) {
    return (
      <div className="w-full flex items-center justify-center flex-col h-[40vh] md:h-[50vh] p-5 animate-pulse">
        <div className="w-full max-w-2xl space-y-4">
          <div className="h-12 bg-neutral-950 rounded w-3/4 mx-auto"></div>
          <div className="h-6 bg-neutral-950 rounded w-full mx-auto"></div>
          <div className="h-6 bg-neutral-950 rounded w-5/6 mx-auto"></div>
          <div className="h-10 bg-neutral-950 rounded w-1/2 mx-auto mt-4"></div>
        </div>
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease: "easeInOut" }}
      className="relative w-full flex flex-col items-center justify-center text-center p-8 min-h-[50vh] bg-cover bg-center"
      style={{
        backgroundImage: currentBusinessData?.logoURL
          ? `url(${currentBusinessData.logoURL})`
          : "none",
      }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/60" />

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center gap-6 max-w-4xl">
        <motion.h1
          initial={{ opacity: 0, y: -15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-4xl sm:text-6xl font-extrabold tracking-tight text-white drop-shadow-lg"
        >
          {profWord(currentBusinessData?.businessName, "all")}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-lg sm:text-xl text-gray-200 max-w-2xl italic drop-shadow-md"
        >
          {currentBusinessData?.businessMotto}
        </motion.p>

        {/* Contact buttons grouped */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="w-full max-w-md mt-6"
        >
          <ContactCard transparent contactLabel={false} />
        </motion.div>
      </div>
    </motion.div>
  );
}
