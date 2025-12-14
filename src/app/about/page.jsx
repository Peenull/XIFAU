import Footer from "../Components/General/Footer";
import Link from "next/link";
import { AlertCircle, Gift, Target, Star } from "react-feather";

export default function Page() {
  return (
    <>
      <div className="min-h-screen font-sans bg-black text-white">
        <div className="flex flex-col items-center px-6 py-12 space-y-12">
          {/* Header */}
          <h1 className="font-extrabold text-5xl sm:text-6xl text-center tracking-tight">
            XIFAU
          </h1>

          {/* Intro */}
          <div className="max-w-2xl text-center">
            <p className="text-lg sm:text-xl font-medium text-neutral-300 leading-relaxed">
              XIFAU is a platform built for local designers and business owners
              to showcase their products, share their work, and connect with
              customers — all in one place.
            </p>
          </div>

          {/* Problem Card */}
          <div className="max-w-xl w-full p-8 rounded-2xl text-center flex flex-col items-center shadow-lg border bg-neutral-950 border-neutral-800 space-y-4">
            <AlertCircle className="w-12 h-12 text-red-500" />
            <h2 className="font-bold text-2xl">The Problem We Solve</h2>
            <p className="font-medium text-neutral-300 leading-relaxed">
              Instead of searching through your phone or computer every time a
              customer asks for photos of your designs or products, XIFAU gives
              you a faster way. Everything you need is organized, online, and
              ready to share instantly.
            </p>
          </div>

          {/* What We Offer Card */}
          <div className="max-w-xl w-full p-8 rounded-2xl text-center flex flex-col items-center shadow-lg border bg-neutral-950 border-neutral-800 space-y-4">
            <Gift className="w-12 h-12 text-emerald-500" />
            <h2 className="font-bold text-2xl">What We Offer</h2>
            <p className="font-medium text-neutral-300">
              A central hub where businesses and designers can upload their
              products and designs, all with simple, sharable links.
            </p>
            <p className="font-medium text-neutral-300">
              Upload once, then share everywhere — anytime.
            </p>
            <p className="font-medium text-neutral-300">
              Plus, XIFAU works as a secure backup. If something happens to your
              device, your work stays safe and just a click away.
            </p>
          </div>

          {/* Why Choose Us Card (new option) */}
          <div className="max-w-xl w-full p-8 rounded-2xl text-center flex flex-col items-center shadow-lg border bg-neutral-950 border-neutral-800 space-y-4">
            <Star className="w-12 h-12 text-yellow-500" />
            <h2 className="font-bold text-2xl">Why Choose Us</h2>
            <p className="font-medium text-neutral-300">
              We focus on simplicity, reliability, and accessibility. Unlike
              other platforms, XIFAU is designed with local businesses in mind —
              lightweight, affordable, and easy to use.
            </p>
          </div>

          {/* Mission Card */}
          <div className="max-w-xl w-full p-8 rounded-2xl text-center flex flex-col items-center shadow-lg border bg-neutral-950 border-neutral-800 space-y-4">
            <Target className="w-12 h-12 text-purple-500" />
            <h2 className="font-bold text-2xl">Our Mission</h2>
            <p className="font-medium text-neutral-300 leading-relaxed">
              Our mission is simple: to empower local talent by giving them a
              reliable space to grow, share, and connect. Whether you’re a
              designer, creator, or small business owner, XIFAU is here to make
              your work visible and accessible to your community and beyond.
            </p>
          </div>

          {/* CTA Card */}
          <div className="max-w-xl w-full p-10 rounded-2xl text-center flex flex-col items-center shadow-xl border border-neutral-800 bg-gradient-to-r from-emerald-700 to-emerald-600 space-y-6">
            <h2 className="font-bold text-3xl text-white">Get Started</h2>
            <p className="font-medium text-white/90 leading-relaxed">
              Ready to showcase your products and connect with customers? Join
              XIFAU today and take your business online.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href="/join"
                className="px-8 py-3 rounded-full bg-white text-black font-semibold hover:bg-neutral-200 transition"
              >
                Join Now
              </Link>
              <Link
                href="/signin"
                className="px-8 py-3 rounded-full border border-white font-semibold text-white hover:bg-white hover:text-black transition"
              >
                Sign In
              </Link>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
}
