"use client";
import { useContext } from "react";
import { BusinessDataStates } from "../Customer/BusinessDataProvider";
import Link from "next/link";
import { profWord } from "../../functions/ProfWord";
import { Grid, Save } from "react-feather";
import { useAuthState } from "react-firebase-hooks/auth";
import { auth } from "../../../../lib/firebase";
import Image from "next/image";

export default function CustomerSidebar({ exactLocation, currentCategory }) {
  const [user] = useAuthState(auth);
  const { currentBusinessData } = useContext(BusinessDataStates);

  return (
    <aside className="fixed top-0 left-0 z-40 w-64 h-screen bg-black text-white flex flex-col border-r border-gray-800">
      {/* Header */}
      <div className="p-6 flex flex-col items-center border-b border-gray-800">
        {currentBusinessData?.logoURL && (
          <Link href={`/${currentBusinessData?.businessName}`}>
            <Image
              height={200}
              width={200}
              src={currentBusinessData?.logoURL}
              alt={`${currentBusinessData?.businessName} logo`}
              className="w-16 h-16 rounded-full object-cover border border-gray-600 hover:scale-105 transition-transform"
            />
          </Link>
        )}
        <Link
          href={`/${currentBusinessData?.businessName}`}
          className="mt-4 text-xl font-semibold tracking-wide hover:text-gray-300 transition-colors"
        >
          {profWord(currentBusinessData?.businessName, "all")}
        </Link>
      </div>

      {/* Categories */}
      <nav className="flex-1 p-5 border-b border-gray-800">
        <h2 className="text-xs uppercase tracking-wider text-gray-400 mb-4">
          Categories
        </h2>
        <ul className="space-y-2">
          <Link
            href={`/${currentBusinessData?.businessName}`}
            className={`flex items-center p-2 rounded-lg transition-colors ${
              exactLocation === currentBusinessData?.businessName
                ? "bg-gray-700 text-white"
                : "hover:bg-gray-800 text-gray-300"
            }`}
          >
            <span className="font-medium">All</span>
          </Link>
          {currentBusinessData?.categories?.map((category) => (
            <Link
              href={`/${currentBusinessData?.businessName}/${category}`}
              key={category}
              className={`flex items-center p-2 rounded-lg transition-colors ${
                currentCategory === category
                  ? "bg-gray-700 text-white"
                  : "hover:bg-gray-800 text-gray-300"
              }`}
            >
              <span className="font-medium">{profWord(category)}</span>
            </Link>
          ))}
        </ul>
      </nav>

      {/* Owner Controls */}
      {user?.uid === currentBusinessData?.ownerId && (
        <div className="p-5">
          <h2 className="text-xs uppercase tracking-wider text-gray-400 mb-4">
            Manage
          </h2>
          <ul className="space-y-2">
            <li>
              <Link
                href={`/dashboard/${currentBusinessData?.businessName}`}
                className={`flex items-center gap-2 p-2 rounded-lg transition-colors ${
                  exactLocation === "dashboard"
                    ? "bg-gray-700 text-white"
                    : "hover:bg-gray-800 text-gray-300"
                }`}
              >
                <Grid size={18} />
                <span className="font-medium">Business</span>
              </Link>
            </li>
            <li>
              <Link
                href={`/${currentBusinessData?.businessName}/saved`}
                className={`flex items-center gap-2 p-2 rounded-lg transition-colors ${
                  exactLocation === "saved"
                    ? "bg-gray-700 text-white"
                    : "hover:bg-gray-800 text-gray-300"
                }`}
              >
                <Save size={18} />
                <span className="font-medium">Saved</span>
              </Link>
            </li>
          </ul>
        </div>
      )}
    </aside>
  );
}
