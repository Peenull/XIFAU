"use client";
import { useParams, usePathname } from "next/navigation";
import CustomerSidebar from "../Components/Customer/CustomerSidebar";
import BusinessDataProvider from "../Components/Customer/BusinessDataProvider";

export default function BusinessLayout({ children }) {
  const params = useParams();
  const businessName = params.businessName;
  const currentCategory = params.category;

  const exactLocation = usePathname().slice(usePathname().lastIndexOf("/") + 1);

  const isDashBoard = exactLocation == "dashboard";

  return (
    <BusinessDataProvider businessName={businessName}>
      {!isDashBoard && (
        <div className="hidden md:block">
          <CustomerSidebar
            currentCategory={currentCategory}
            businessName={businessName}
            exactLocation={exactLocation}
          />
        </div>
      )}

      <main className={` ${!isDashBoard && "md:ml-62"}`}>{children}</main>
    </BusinessDataProvider>
  );
}
