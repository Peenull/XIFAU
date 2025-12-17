"use client";

import { useAuthState } from "react-firebase-hooks/auth";
import { auth } from "../../../../lib/firebase";
import Link from "next/link";

function CheckOwner(props) {
  const [user, loading] = useAuthState(auth);

  if (user) {
    return (
      <Link
        className=" fixed px-10 py-1 my-1 rounded-full font-bold text-sm transition-colors duration-300  bg-neutral-800 text-white text-center  z-10 hover:bg-neutral-700 active:bg-neutral-600 flex  gap-2"
        href={"/dashboard"}
      >
        {" "}
        Dashboard
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path>
          <polyline points="15 3 21 3 21 9"></polyline>
          <line x1="10" y1="14" x2="21" y2="3"></line>
        </svg>
      </Link>
    );
  }
}

export default CheckOwner;
