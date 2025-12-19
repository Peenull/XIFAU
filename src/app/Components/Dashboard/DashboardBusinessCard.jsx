import { profWord } from "@/app/functions/ProfWord";
import { doc, getDoc, onSnapshot } from "firebase/firestore";
import Link from "next/link";
import React, { useContext, useEffect, useState } from "react";
import { auth, db } from "../../../../lib/firebase";
import { useAuthState } from "react-firebase-hooks/auth";
import VisitBusinessSite from "../Business/VisitBusinessSite";
import ShareSite from "../General/ShareSite";
import { States } from "../General/Director";
import { Edit3 } from "react-feather";
import Image from "next/image";

export default function DashboardBusinessCard({ businessName }) {
  const [business, setBusiness] = useState(null);
  const [user, loading] = useAuthState(auth);

  const { notify } = useContext(States);

  useEffect(() => {
    const getBusiness = async () => {
      if (!user) return;
      const businessReference = doc(db, `businesses/${businessName}`);
      const businessDoc = await getDoc(businessReference);
      setBusiness({ id: businessDoc.id, ...businessDoc.data() });
    };
    getBusiness();
  }, [businessName]);

  return (
    <div className="flex flex-col w-full justify-center border rounded-md border-neutral-900 p-4 gap-2 overflow-hidden">
      {business?.logoURL && (
        <Image
          height={200}
          width={200}
          className="w-full object-contain max-h-48 rounded-md"
          src={business?.logoURL}
          alt={`${business?.businessName} logo`}
        />
      )}
      <hr className="w-full my-2" />

      <Link
        className="text-3xl truncate font-semibold hover:text-neutral-300 transition-colors"
        key={businessName}
        href={`/dashboard/${businessName}`}
      >
        {profWord(business?.businessName, "all")}
      </Link>

      <p className="text-neutral-500 truncate">{business?.description}</p>

      <p className="flex justify-between my-1 text-neutral-700">
        <span className="truncate">
          Link: {`${origin}/${business?.businessName}`}
        </span>
        <span
          title="Copy business URL"
          onClick={() => {
            navigator.clipboard.writeText(
              `${origin}/${business?.businessName}`
            );
            notify("Link copied to clipboard!", true, 2000);
          }}
          className="text-sm border-2 border-neutral-800 px-2 rounded-full cursor-pointer text-white hover:bg-neutral-700 transition-colors"
        >
          Copy
        </span>
      </p>

      <p className="text-neutral-700">{business?.businessNumber}</p>

      <div className="border-t flex gap-2 pt-2">
        <ShareSite business={business} />
        <VisitBusinessSite businessName={business?.businessName} />
        <Link
          href={`/dashboard/${business?.businessName}`}
          className="flex items-center justify-center gap-2 border rounded-full py-2 px-4 bg-neutral-800/50 hover:bg-gray-700/80 transition-colors whitespace-nowrap w-full"
          title="Open business"
        >
          <Edit3 size={16} />
        </Link>
      </div>
    </div>
  );
}
