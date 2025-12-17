"use client";
import { useContext } from "react";
import { BusinessDataStates } from "../Customer/BusinessDataProvider";
import Link from "next/link";
import { profWord } from "../../functions/ProfWord";
import { Grid, Save } from "react-feather";
import { useAuthState } from "react-firebase-hooks/auth";
import { auth } from "../../../../lib/firebase";
import { FaDotCircle } from "react-icons/fa";

export default function CustomerSidebar({ exactLocation, currentCategory }) {
  const [user, loading] = useAuthState(auth);
  const { currentBusinessData } = useContext(BusinessDataStates);

  return (
    <aside className="fixed top-0 left-0 z-40 w-64 h-screen bg-black text-white p-4 flex flex-col border-r border-gray-700">
      {currentBusinessData?.logoURL && (
        <Link href={`/${currentBusinessData?.businessName}`}>
          {" "}
          <img
            src={currentBusinessData?.logoURL}
            alt={`${currentBusinessData?.businessName} logo`}
            className="w-12 h-12 rounded-full object-cover border"
          />
        </Link>
      )}
      <Link
        href={`/${currentBusinessData?.businessName}`}
        className="text-2xl font-bold mb-4"
      >
        {profWord(currentBusinessData?.businessName, "all")}
      </Link>
      <nav className="border-b">
        <h2 className="text-lg font-semibold mb-2">Categories</h2>
        <ul className="space-y-2">
          <li
            className={`flex items-center p-2 rounded-lg gap-2 ${
              exactLocation == currentBusinessData?.businessName
                ? "bg-gray-700"
                : "hover:bg-gray-800"
            }`}
          >
            <Link href={`/${currentBusinessData?.businessName}`}>All</Link>
          </li>
          {currentBusinessData?.categories?.map((category) => (
            <li
              className={` p-2 rounded-lg items-center gap-1 flex ${
                currentCategory === category
                  ? "bg-gray-700"
                  : "hover:bg-gray-800"
              }`}
              key={category}
            >
              <FaDotCircle />
              <Link href={`/${currentBusinessData?.businessName}/${category}`}>
                {profWord(category)}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
      {user?.uid == currentBusinessData?.ownerId && (
        <div>
          <ul className="space-y-2">
            <li>
              <Link
                href={`/dashboard/${currentBusinessData?.businessName}`}
                className={`flex items-center gap-2 p-2 rounded-lg font-bold ${
                  exactLocation == "dashboard"
                    ? "bg-gray-700"
                    : "hover:bg-gray-800"
                }`}
              >
                <Grid size={20} />
                <span>Business</span>
              </Link>
              <Link
                href={`/${currentBusinessData?.businessName}/saved`}
                className={`flex items-center gap-2 p-2 rounded-lg ${
                  exactLocation == "saved" ? "bg-gray-700" : "hover:bg-gray-800"
                }`}
              >
                <Save size={20} className="text-white" />
                <span>Saved</span>
              </Link>
            </li>
          </ul>
        </div>
      )}
    </aside>
  );
}
