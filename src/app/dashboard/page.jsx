"use client";

import { useEffect, useState } from "react";
import { useAuthState } from "react-firebase-hooks/auth";
import { auth, db } from "../../../lib/firebase";
import { doc, onSnapshot } from "firebase/firestore";
import Link from "next/link";
import NewBusinesses from "../Components/Dashboard/NewBusiness";
import DashboardBusinessCard from "../Components/Dashboard/DashboardBusinessCard";
import { Plus, Settings } from "react-feather";
import DashBoardSidebar from "../Components/Dashboard/DashBoardSideBar";
import BusinessFooter from "../Components/Business/BusinessFooter";

export const metaData = {
  title: "Dashboard - XIFAU",
};

export default function DashBoard() {
  const [userData, setUserData] = useState(null);
  const [user, loading] = useAuthState(auth);
  const [isCreatingBusiness, setIsCreatingBusiness] = useState(false);

  useEffect(() => {
    if (loading || !user) return;

    const userReference = doc(db, `users/${user?.uid}`);
    const unsubscribe = onSnapshot(userReference, (snapshot) => {
      if (snapshot.exists()) {
        setUserData({ id: snapshot.id, ...snapshot.data() });
      }
    });
    return () => unsubscribe();
  }, [user]);

  if (loading)
    return (
      <div className="flex items-center justify-center h-screen text-neutral-500">
        Loading dashboard...
      </div>
    );

  if ((!user || !userData) && !loading)
    return (
      <>
        {" "}
        <div className="flex flex-col items-center justify-center h-screen ">
          <p className="text-neutral-300 font-bold">You are not Signed in.</p>
          <p className="text-neutral-500 font-semibold">
            Please Sign into you XIFAU account to continue
          </p>
          <Link
            className="px-10 py-1 my-1 rounded-full font-bold text-sm transition-colors duration-300  bg-[#3182CE] text-white  text-center "
            href={"/join"}
          >
            Join
          </Link>
          <Link
            className="px-10 py-1 my-1 rounded-full font-bold text-sm transition-colors duration-300  bg-[#3182CE] text-white  text-center "
            href={"/signin"}
          >
            Sign in
          </Link>

          <Link
            className="px-10 py-1 my-1 rounded-full font-bold text-sm transition-colors duration-300  bg-[#3182CE] text-white  text-center "
            href={"/"}
          >
            Home Page
          </Link>
        </div>
        <BusinessFooter />
      </>
    );

  if (user && userData) {
    return (
      <>
        {userData && (
          <div className="min-h-screen">
            {/* Sidebar */}
            <div className="hidden md:block">
              <DashBoardSidebar
                userData={userData}
                setIsCreatingBusiness={() =>
                  setIsCreatingBusiness(!isCreatingBusiness)
                }
              />
            </div>

            {/* Mobile Header */}
            <div className="mb-6 flex flex-col items-center gap-3 md:hidden">
              {/* Fake avatar with gradient background */}
              <div className="w-16 h-16 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 flex items-center justify-center text-xl font-bold shadow-md text-white">
                {userData?.name?.[0]?.toUpperCase()}
              </div>

              {/* User info */}
              <div className="text-center">
                <h1 className="text-xl font-semibold">{userData.name}</h1>
                <p className="text-sm text-neutral-400">{userData.email}</p>
                <p className="text-xs text-neutral-500 italic">
                  ID: {userData.id}
                </p>
              </div>
            </div>

            {/* Main Content */}
            <div className="min-h-screen bg-neutral-950 text-neutral-100 p-4 font-sans transition-colors duration-300 md:ml-64">
              {isCreatingBusiness ? (
                <NewBusinesses
                  setIsCreatingBusiness={setIsCreatingBusiness}
                  currentBusinesses={userData.businesses}
                />
              ) : (
                <>
                  {userData?.businesses?.length < 1 ? (
                    <div className="flex flex-col items-center justify-center text-center p-6 border rounded-md bg-neutral-900/30">
                      <p className="mb-4 text-neutral-400">
                        You don't have any business yet. Create one to get
                        started.
                      </p>
                      <button
                        className="p-2 bg-green-600 rounded-md text-white font-bold hover:bg-green-700 transition-colors whitespace-nowrap flex gap-2 active:bg-green-800"
                        onClick={() =>
                          setIsCreatingBusiness(!isCreatingBusiness)
                        }
                      >
                        Create Business
                      </button>
                    </div>
                  ) : (
                    <div className="grid gap-4 w-full md:grid-cols-2 lg:grid-cols-3">
                      {userData?.businesses?.map((businessName) => (
                        <DashboardBusinessCard
                          key={businessName}
                          businessName={businessName}
                          ownerID={userData.id}
                        />
                      ))}
                    </div>
                  )}
                </>
              )}
            </div>
            {/* Mobile action buttons */}
            <div className="flex flex-col gap-3 w-full md:hidden py-4 px-1">
              <button
                aria-label="Open settings"
                className="p-2 bg-neutral-900/80 rounded-md flex items-center gap-2 w-full font-bold hover:bg-purple-600 transition-all hover:scale-101"
              >
                <Settings size={16} /> Settings
              </button>
              {userData?.businesses?.length >= 3 ? (
                <div className="p-2 text-red-500 font-semibold text-center">
                  You’ve reached the maximum of 3 businesses for this account.
                </div>
              ) : (
                <button
                  aria-label="Create new business"
                  className="p-2 bg-neutral-900/80 rounded-md flex items-center gap-2 w-full font-bold cursor-pointer hover:bg-green-600 transition-all hover:scale-101"
                  onClick={() => setIsCreatingBusiness(true)}
                >
                  <Plus size={16} /> Create
                </button>
              )}
            </div>

            {/* Footer */}
            <BusinessFooter />
          </div>
        )}
      </>
    );
  }
}
