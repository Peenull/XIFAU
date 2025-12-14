"use client";
import { createContext, useEffect, useState } from "react";
import { doc, getDoc } from "firebase/firestore";
import { db } from "../../../../lib/firebase";

export const BusinessDataStates = createContext();

export default function BusinessDataProvider({ children, businessName }) {
  const [currentBusinessData, setCurrentBusinessData] = useState(null);

  useEffect(() => {
    if (!businessName) return;
    const getData = async () => {
      let businessDocRef = doc(db, `businesses/${businessName}`);
      try {
        const snapshot = await getDoc(businessDocRef);
        if (snapshot.exists()) {
          setCurrentBusinessData({ ...snapshot.data() });
        } else {
          setCurrentBusinessData(null);
        }
      } catch (error) {
        console.error("Error fetching business data:", error);
        setCurrentBusinessData(null);
      }
    };
    getData();
  }, [businessName]);

  return (
    <BusinessDataStates.Provider value={{ currentBusinessData }}>
      {children}
    </BusinessDataStates.Provider>
  );
}
