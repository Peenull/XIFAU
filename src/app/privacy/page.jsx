import Link from "next/link";

export const metadata = {
  title: "Privacy Policy - XIFAU",
};

export default function PrivacyPage() {
  return (
    <div className="max-w-4xl mx-auto p-6 mt-12">
      <h1 className="text-3xl font-bold mb-4">Privacy Policy</h1>

      <p className="mb-4 text-neutral-400">
        XIFAU respects your privacy. This page explains what information we
        collect and how we use it.
      </p>

      <section className="mb-4">
        <h2 className="text-xl font-semibold mb-2">
          1. Information We Collect
        </h2>
        <p className="text-neutral-400">
          We collect information you provide directly (e.g., account details,
          product listings, images) and data about your use of the site
          (analytics and logs). We do not sell personal data.
        </p>
      </section>

      <section className="mb-4">
        <h2 className="text-xl font-semibold mb-2">2. How We Use Data</h2>
        <p className="text-neutral-400">
          We use data to operate the service, improve features, and communicate
          with users. We may use analytics to understand usage patterns.
        </p>
      </section>

      <section className="mb-4">
        <h2 className="text-xl font-semibold mb-2">3. Security</h2>
        <p className="text-neutral-400">
          We take reasonable steps to protect data, but no system is completely
          secure. Report concerns to our contact email.
        </p>
      </section>

      <section className="mb-4">
        <h2 className="text-xl font-semibold mb-2">
          4. Cookies & Third Parties
        </h2>
        <p className="text-neutral-400">
          We may use cookies and third-party services (analytics, image
          hosting). These providers have their own policies; review them for
          details.
        </p>
      </section>

      <section className="mb-4">
        <h2 className="text-xl font-semibold mb-2">5. Changes</h2>
        <p className="text-neutral-400">
          We may update this policy; continued use after changes implies
          acceptance. Check this page for updates.
        </p>
      </section>

      <section className="mb-6">
        <h2 className="text-xl font-semibold mb-2">Contact</h2>
        <p className="text-neutral-400">
          Questions about privacy can be sent to
          <Link href="/contact" className="underline ml-1">
            Contact
          </Link>
          .
        </p>
      </section>

      <Link href="/" className="text-sm underline">
        Back to Home
      </Link>
    </div>
  );
}
