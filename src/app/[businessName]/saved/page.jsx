"use client";
import React, { useEffect, useState } from "react";
import SavedMapper from "@/app/Components/Save/SavedMapper";
import { clientGetProducts } from "@/app/functions/IDB";
import BottomNavBar from "@/app/Components/Customer/BottomNavBar";
import { Download } from "react-feather";
import { useParams } from "next/navigation";

export default function page() {
  const [store, setStore] = useState([]);
  const businessName = useParams().businessName;

  useEffect(() => {
    const getHistory = async () => {
      let historyProducts = await clientGetProducts("saved-products");
      setStore(() => [...historyProducts]);
    };
    if (store.length == 0) {
      getHistory();
    }
  }, []);

  return (
    <>
      <div className="min-h-screen flex flex-col ">
        <div className="flex items-center justify-around sticky top-0 z-10 bg-black">
          <h2 className="border w-full p-2 flex items-center justify-center gap-2 font-bold">
            <Download size={18} /> Saved
          </h2>
        </div>
        <SavedMapper businessName={businessName} products={store} />
      </div>
      <BottomNavBar />
    </>
  );
}
