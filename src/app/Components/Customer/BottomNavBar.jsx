"use client";
import { useContext } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { Home, Bookmark, Grid, Save } from "react-feather";
import { BusinessDataStates } from "./BusinessDataProvider";
import { useAuthState } from "react-firebase-hooks/auth";
import { auth } from "../../../../lib/firebase";

function BottomNavBar() {
  const [user, loading] = useAuthState(auth);
  const params = useParams();
  const businessName = params.businessName;
  const { currentBusinessData } = useContext(BusinessDataStates);

  return (
    <div className="sticky bottom-0 left-0 z-[9999] w-full border-t border-gray-700  lg:hidden bg-black">
      <div className="flex justify-around mx-auto font-medium">
        <Link
          href={`/${businessName}`}
          className="inline-flex flex-col items-center justify-center hover:bg-gray-700 active:bg-gray-600 py-1.5 w-full"
        >
          <Home className="text-white" />
          <p className={`text-xs`}>Home</p>
        </Link>
        {user?.uid == currentBusinessData?.ownerId && (
          <Link
            href={`/dashboard/${businessName}`}
            className="inline-flex flex-col items-center justify-center hover:bg-gray-700 active:bg-gray-600 py-1.5 w-full"
          >
            <Grid className="text-white" />
            <p className={`text-xs`}>Business</p>
          </Link>
        )}

        <Link
          href={`/${businessName}/saved`}
          className="inline-flex flex-col items-center justify-center hover:bg-gray-700 active:bg-gray-600 py-1.5 w-full"
        >
          <Save className="text-white" />
          <p className={`text-xs`}>Saved</p>
        </Link>
      </div>
    </div>
  );
}

export default BottomNavBar;
