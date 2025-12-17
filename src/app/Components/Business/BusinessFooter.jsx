import Link from "next/link";

function BusinessFooter() {
  return (
    <div className="md:ml-64 border-t border-neutral-800 py-3">
      <div className="max-w-6xl mx-auto text-center text-neutral-500 text-sm">
        <p>&copy; {new Date().getFullYear()} XIFAU. All rights reserved.</p>
        <div className="mt-2 space-x-4">
          <Link href="/terms" className="hover:underline transition-colors">
            Terms of Service
          </Link>
          <Link href="/privacy" className="hover:underline transition-colors">
            Privacy Policy
          </Link>
          <Link href="/faq" className="hover:underline transition-colors">
            FAQ
          </Link>
        </div>
      </div>
    </div>
  );
}

export default BusinessFooter;
