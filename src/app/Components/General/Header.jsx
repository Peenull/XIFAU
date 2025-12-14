"use client";
import Link from "next/link";
import { useState } from "react";
import { Menu, X } from "react-feather";

function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 backdrop-blur-md border-b border-neutral-800 bg-neutral-950/70">
      <div className="container mx-auto flex items-center justify-between p-4">
        {/* Logo */}
        <Link
          href="/"
          className="text-3xl font-extrabold tracking-tight text-white"
        >
          XIFAU
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-6 text-sm font-medium">
          <Link href="/about" className="text-neutral-400 hover:text-white">
            About
          </Link>
          <Link href="/privacy" className="text-neutral-400 hover:text-white">
            Privacy
          </Link>
          <Link href="/terms" className="text-neutral-400 hover:text-white">
            Terms
          </Link>
        </nav>

        {/* Desktop Actions */}
        <div className="hidden md:flex items-center space-x-4">
          <Link
            href="/join"
            className="px-6 py-2 rounded-full font-semibold shadow-lg bg-green-600 hover:bg-green-500 transition-colors text-white"
          >
            Join
          </Link>
          <Link
            href="/signin"
            className="px-6 py-2 rounded-full font-semibold border border-neutral-700 text-white hover:bg-neutral-800 transition-colors"
          >
            Sign In
          </Link>
        </div>

        {/* Mobile menu button */}
        <button onClick={() => setOpen(!open)} className="md:hidden text-white">
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Nav */}
      {open && (
        <div className="md:hidden bg-neutral-950 border-t border-neutral-800">
          <nav className="flex flex-col p-4 space-y-4 text-sm font-medium">
            <Link href="/about" className="text-neutral-400 hover:text-white">
              About
            </Link>
            <Link href="/privacy" className="text-neutral-400 hover:text-white">
              Privacy
            </Link>
            <Link href="/terms" className="text-neutral-400 hover:text-white">
              Terms
            </Link>
            <Link
              href="/join"
              className="px-4 py-2 rounded-full font-semibold bg-green-600 hover:bg-green-500 text-white text-center"
            >
              Join
            </Link>
            <Link
              href="/signin"
              className="px-4 py-2 rounded-full font-semibold border border-neutral-700 text-white hover:bg-neutral-800 text-center"
              id="signin"
            >
              Sign In
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}

export default Header;
