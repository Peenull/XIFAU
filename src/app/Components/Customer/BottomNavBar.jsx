"use client";
import { useContext } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { Home, Grid, Save, User, Search } from "react-feather";
import { BusinessDataStates } from "./BusinessDataProvider";
import { useAuthState } from "react-firebase-hooks/auth";
import { auth } from "../../../../lib/firebase";

function BottomNavBar() {
  const [user] = useAuthState(auth);
  const params = useParams();
  const businessName = params.businessName;
  const { currentBusinessData } = useContext(BusinessDataStates);

  const navItems = [
    {
      href: `/${businessName}/saved`,
      label: "Saved",
      icon: <Save size={22} />,
    },
    {
      href: `/${businessName}`,
      label: "Home",
      icon: <Home size={22} />,
    },
    {
      href: `#`,
      label: "Search",
      icon: <Search size={22} />,
    },
  ];

  return (
    <nav className="fixed bottom-0 left-0 z-50 w-full border-t border-gray-800 bg-black/95 backdrop-blur-md lg:hidden">
      <div className="flex justify-around items-center text-gray-400">
        {user?.uid === currentBusinessData?.ownerId && (
          <Link
            href={`/dashboard/${businessName}`}
            className="flex flex-col items-center justify-center py-2 w-full hover:text-white transition-colors"
          >
            <Grid size={22} />
            <span className="text-xs mt-1">Business</span>
          </Link>
        )}

        {navItems.map((item) => (
          <Link
            key={item.label}
            href={item.href}
            className="flex flex-col items-center justify-center py-2 w-full hover:text-white transition-colors"
          >
            {item.icon}
            <span className="text-xs mt-1">{item.label}</span>
          </Link>
        ))}

        {user && (
          <Link
            href={`/dashboard`}
            className="flex flex-col items-center justify-center py-2 w-full hover:text-white transition-colors"
          >
            <User size={22} />
            <span className="text-xs mt-1">Profile</span>
          </Link>
        )}
      </div>
    </nav>
  );
}

export default BottomNavBar;
