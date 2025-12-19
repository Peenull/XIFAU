"use client";
import React, { useEffect, useState } from "react";
import SavedMapper from "@/app/Components/Save/SavedMapper";
import { clientGetProducts } from "@/app/functions/IDB";
import BottomNavBar from "@/app/Components/Customer/BottomNavBar";
import { Download } from "react-feather";
import { useParams } from "next/navigation";

export default function Page() {
  const [store, setStore] = useState([]);
  const businessName = useParams().businessName;

  useEffect(() => {
    const getHistory = async () => {
      let historyProducts = await clientGetProducts("saved-products");
      setStore(() => [...historyProducts]);
    };
    if (store.length === 0) {
      getHistory();
    }
  }, []);

  return (
    <>
      <div className="min-h-screen flex flex-col bg-black text-white">
        {/* Header */}
        <div className="sticky top-0 z-20 bg-black/95 backdrop-blur-md border-b border-gray-800">
          <div className="flex items-center justify-center gap-2 py-3">
            <Download size={20} className="text-indigo-400" />
            <h2 className="text-lg font-semibold tracking-wide text-white">
              Saved Products
            </h2>
          </div>
        </div>

        {/* Content */}
        <div className="flex-1">
          <SavedMapper businessName={businessName} products={store} />
        </div>
      </div>
      <BottomNavBar />
    </>
  );
}
