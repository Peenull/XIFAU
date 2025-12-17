import Link from "next/link";

function VisitBusinessSite({ businessName }) {
  return (
    <Link
      className="flex items-center justify-center gap-2 border bg-neutral-800/50 hover:bg-gray-700/80 active:bg-gray-700 py-1 px-4 rounded-full font-bold text-sm  transition-colors whitespace-nowrap w-full"
      href={`/${businessName}`}
      title="Visit business site."
    >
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

export default VisitBusinessSite;
