"use client";
import { Grid } from "react-feather";
import Link from "next/link";

export default function VisitDashboard() {
  return (
    <Link
      title="Go to Dashboard"
      href={"/dashboard"}
      className="flex items-center justify-center gap-2 border rounded-full  py-0.5 px-4  bg-neutral-800/50 hover:bg-gray-700/80  transition-colors whitespace-nowrap w-full"
    >
      <Grid size={16} />
    </Link>
  );
}
