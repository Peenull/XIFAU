import Link from "next/link";
import { Facebook, MessageCircle } from "react-feather";
import { FaWhatsapp } from "react-icons/fa";

function Footer() {
  return (
    <footer className="w-full bg-neutral-950 text-neutral-200 mt-20 border-t border-neutral-800">
      <div className="max-w-6xl mx-auto px-6 py-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
        {/* Brand / Left */}
        <div className="flex-1 min-w-0">
          <Link href="/" className="inline-block">
            <div className="inline-flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center shadow-md">
                <span className="text-white font-bold">IXI</span>
              </div>
              <div>
                <h3 className="text-lg font-bold text-white leading-none">
                  XIFAU
                </h3>
                <p className="text-sm text-neutral-400">
                  Showcase Your Craft. Sell Your Vision.
                </p>
              </div>
            </div>
          </Link>
          <p className="mt-4 text-sm text-neutral-400 max-w-md">
            A dedicated platform for local designers and business owners to
            display their products and connect with customers effortlessly.
          </p>
        </div>

        {/* Middle - Links */}
        <div className="flex-1 flex flex-col sm:flex-row gap-8 w-full md:w-auto">
          <div>
            <h4 className="text-sm font-semibold text-neutral-100 mb-3">
              Explore
            </h4>
            <ul className="space-y-2 text-sm text-neutral-400">
              <li>
                <Link href="/join" className="hover:text-white">
                  Join
                </Link>
              </li>
              <li>
                <Link href="/signin" className="hover:text-white">
                  Sign In
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-white">
                  About
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-neutral-100 mb-3">
              Support
            </h4>
            <ul className="space-y-2 text-sm text-neutral-400">
              <li>
                <Link href="/contact" className="hover:text-white">
                  Contact
                </Link>
              </li>
              <li>
                <a
                  href="mailto:peenullJunior@gmail.com"
                  className="hover:text-white"
                >
                  Email Support
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-neutral-100 mb-3">
              Legal
            </h4>
            <ul className="space-y-2 text-sm text-neutral-400">
              <li>
                <Link href="/terms" className="hover:text-white">
                  Terms
                </Link>
              </li>
              <li>
                <Link href="/privacy" className="hover:text-white">
                  Privacy
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Right - CTA / Social */}
        <div className="flex-1 md:flex-none w-full md:w-48">
          <h4 className="text-sm font-semibold text-neutral-100 mb-3">
            Stay in the loop
          </h4>
          <p className="text-sm text-neutral-400 mb-3">
            Follow us or get updates via email.
          </p>
          <div className="flex items-center gap-3">
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
              className="hover:text-white transition-colors text-neutral-300 p-2 rounded-md bg-neutral-900/20"
            >
              <Facebook size={18} />
            </a>
            <a
              href="https://wa.me/23767676946"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp"
              className="hover:text-white transition-colors text-neutral-300 p-2 rounded-md bg-neutral-900/20"
            >
              <FaWhatsapp size={18} />
            </a>
            <a
              href="mailto:peenullJunior@gmail.com"
              aria-label="Email"
              className="hover:text-white transition-colors text-neutral-300 p-2 rounded-md bg-neutral-900/20"
            >
              <MessageCircle size={18} />
            </a>
          </div>
        </div>
      </div>

      <div className="bg-neutral-900/30">
        <div className="max-w-6xl mx-auto px-6 py-4 flex flex-col sm:flex-row items-center justify-between text-sm text-neutral-400 gap-3">
          <div>© {new Date().getFullYear()} XIFAU. All rights reserved.</div>
          <div className="flex items-center gap-4">
            <Link href="/terms" className="hover:text-white">
              Terms
            </Link>
            <Link href="/privacy" className="hover:text-white">
              Privacy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
