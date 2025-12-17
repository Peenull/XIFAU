"use client";

import { Plus, Settings } from "react-feather";

export default function DashBoardSidebar({ userData, setIsCreatingBusiness }) {
  return (
    <aside className="fixed top-0 left-0 z-40 w-64 h-screen bg-gradient-to-b from-black via-neutral-900 to-neutral-800 text-white p-4 flex flex-col border-r border-gray-700">
      <div className="mb-6 flex flex-col items-center gap-3">
        <div className="w-16 h-16 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 flex items-center justify-center text-xl font-bold shadow-md">
          {userData?.name[0]}
        </div>
        <div className="text-center">
          <h1 className="text-xl font-semibold">{userData?.name}</h1>
          <p className="text-sm text-neutral-400">{userData?.email}</p>
          <p className="text-xs text-neutral-500 italic">ID: {userData?.id}</p>
        </div>
      </div>

      <hr className="border-neutral-700 my-4" />

      <h2 className="text-xs uppercase tracking-wide text-neutral-500 mb-2">
        Actions
      </h2>
      <div className="w-full flex flex-col gap-3">
        <button
          aria-label="Open settings"
          className="p-2 rounded-md flex items-center gap-2 w-full font-bold bg-neutral-900/80 hover:bg-purple-600 transition-all hover:scale-105 focus:ring-2 focus:ring-purple-500"
        >
          <Settings size={16} /> Settings
        </button>
        {userData?.businesses.length >= 3 ? (
          <div className="p-2 text-red-500 font-semibold text-center">
            You’ve reached the maximum of 3 businesses for this account.
          </div>
        ) : (
          <button
            aria-label="Create new business"
            className="p-2 bg-neutral-900/80 rounded-md flex items-center gap-2 w-full font-bold cursor-pointer hover:bg-green-600 transition-all hover:scale-105"
            onClick={() => setIsCreatingBusiness(true)}
          >
            <Plus size={16} /> Create
          </button>
        )}
      </div>
    </aside>
  );
}
