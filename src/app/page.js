import Footer from "@/app/Components/General/Footer";
import Header from "@/app/Components/General/Header";
import Link from "next/link";
import CheckOwner from "./Components/Dashboard/CheckOwner";

export default function Home() {
  return (
    <>
      <Header />
      <CheckOwner />
      <main className="min-h-screen font-sans">
        {/* Hero Section */}
        <section className="flex flex-col md:flex-row items-center justify-between pt-20 pb-16 px-6 md:px-12 gap-10 bg-gradient-to-b from-neutral-900 to-neutral-950">
          {/* Left Side (Text) */}
          <div className="flex-1 text-center md:text-left space-y-6">
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold leading-tight tracking-tight text-white">
              Showcase Your Craft. <br />
              Sell Your Vision.
            </h1>
            <p className="mt-4 text-lg sm:text-xl max-w-xl text-neutral-400">
              A dedicated platform for local designers and business owners to
              display their products and connect with customers effortlessly.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 mt-6 justify-center md:justify-start">
              <Link
                href="/join"
                id="join"
                className="py-3 px-8 rounded-full bg-green-600 font-bold text-lg hover:bg-green-500 transition-transform hover:scale-105 shadow-lg text-white"
              >
                Start Showcasing
              </Link>
              <Link
                href="/about"
                className="py-3 px-8 rounded-full border border-neutral-700 font-bold text-lg text-white hover:bg-neutral-800 transition-colors"
              >
                Learn More
              </Link>
            </div>
          </div>

          {/* Right Side (Abstract Graphic) */}
          <div className="flex-1 flex items-center justify-center p-4">
            <div className="relative w-full max-w-md h-80 flex items-center justify-center">
              {/* Base icon */}
              <img
                src="/globe.svg"
                alt="Digital World"
                className="w-full h-full text-neutral-800 opacity-20"
              />

              {/* Floating Cards */}
              <div className="absolute w-48 h-32 bg-neutral-800/50 backdrop-blur-sm rounded-lg transform -rotate-12 -translate-x-10 shadow-lg border border-neutral-700"></div>
              <div className="absolute w-56 h-40 bg-neutral-800/60 backdrop-blur-md rounded-lg transform rotate-6 translate-x-4 shadow-xl border border-neutral-700 p-3">
                <div className="w-3/4 h-3 bg-neutral-600 rounded mb-2"></div>
                <div className="w-1/2 h-3 bg-neutral-600 rounded"></div>
              </div>
              <div className="absolute w-40 h-24 bg-green-500/10 backdrop-blur-lg rounded-lg transform rotate-3 -bottom-8 -right-4 shadow-2xl border border-green-500/50 p-2">
                <div className="w-full h-2 bg-green-400/50 rounded-full"></div>
              </div>
            </div>
          </div>
        </section>

        {/* What We Offer Section */}
        <section className="flex flex-col items-center justify-center p-8 sm:p-12 space-y-8 bg-light dark:bg-dark border-t border-b border-soft-white dark:border-soft-black">
          <h2 className="text-2xl sm:text-3xl font-bold text-center text-foreground">
            What We Offer
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-4xl">
            {/* Offer 1 */}
            <div className="p-6 rounded-lg text-center flex flex-col items-center shadow-md border bg-neutral-950 border-neutral-900 ">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="w-12 h-12 text-purple-600 dark:text-purple-400 mb-4"
              >
                <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"></path>
              </svg>
              <h3 className="font-bold text-xl mb-2 text-white">
                Build Your Online Shop
              </h3>
              <p className="text-neutral-400">
                Easily set up your own digital space to display your products
                and designs, bringing your business online without any coding
                knowledge.
              </p>
            </div>
            {/* Offer 2 */}
            <div className="p-6 rounded-lg text-center flex flex-col items-center shadow-md border border-neutral-900 bg-neutral-950">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="w-12 h-12 text-purple-600 dark:text-purple-400 mb-4"
              >
                <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"></path>
                <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"></path>
              </svg>
              <h3 className="font-bold text-xl mb-2 text-white">
                Share With Ease
              </h3>
              <p className="text-neutral-400">
                Generate a unique link for your business and share it directly
                with clients, saving time from sharing countless photos on
                platforms like WhatsApp.
              </p>
            </div>
            {/* Offer 3 */}
            <div className="p-6 rounded-lg text-center flex flex-col items-center shadow-md border border-neutral-900 bg-neutral-950">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="w-12 h-12 text-purple-600 dark:text-purple-400 mb-4"
              >
                <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h17a1 1 0 0 1 1 1v14zm-4-10H6" />
                <path d="M16 13H6" />
              </svg>
              <h3 className="font-bold text-xl mb-2 text-white">
                Simplify Your Sales
              </h3>
              <p className="text-neutral-400">
                Provide a professional and seamless viewing experience for your
                customers, helping you close more sales and grow your reputation
                in Cameroon.
              </p>
            </div>
          </div>
        </section>

        {/* Get Started Section */}
        <section className="flex flex-col items-center justify-center p-8 sm:p-12 space-y-6 text-center bg-neutral-900">
          <h2 className="text-2xl sm:text-3xl font-bold text-white">
            Get Started
          </h2>
          <div className="flex flex-col items-center gap-4 p-6 rounded-xl shadow-xl w-full max-w-sm bg-neutral-800 text-white">
            <h3 className="text-lg font-semibold text-foreground">
              Display your designs today
            </h3>
            <Link
              href={"/join"}
              className="w-full py-3 px-6 text-center font-bold text-lg text-white bg-green-600 rounded-full hover:bg-green-500 transition-transform hover:scale-105 shadow-md"
            >
              Join Now
            </Link>
            <p className="text-sm text-foreground">
              Already have an account?
              <Link href="/signin" id="signin" className="underline ml-1">
                Sign In
              </Link>
            </p>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
