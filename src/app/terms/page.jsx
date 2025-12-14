import Link from "next/link";

export const metadata = {
  title: "Terms & Conditions - XIFAU",
};

export default function TermsPage() {
  return (
    <div className="max-w-4xl mx-auto p-6 mt-12">
      <h1 className="text-3xl font-bold mb-4">Terms & Conditions</h1>

      <p className="mb-4 text-neutral-400">
        Welcome to XIFAU. These terms and conditions govern your use of our
        platform. By accessing or using our site you agree to these terms.
      </p>

      <section className="mb-4">
        <h2 className="text-xl font-semibold mb-2">1. Use of the Service</h2>
        <p className="text-neutral-400">
          You may use XIFAU to browse and list products. You agree not to use
          the service for illegal purposes or to violate the rights of others.
        </p>
      </section>

      <section className="mb-4">
        <h2 className="text-xl font-semibold mb-2">2. User Content</h2>
        <p className="text-neutral-400">
          You are responsible for the content you upload. You grant XIFAU a
          non-exclusive license to display that content on the platform.
        </p>
      </section>

      <section className="mb-4">
        <h2 className="text-xl font-semibold mb-2">3. Intellectual Property</h2>
        <p className="text-neutral-400">
          All site design, text, graphics, and code are owned by XIFAU or our
          licensors. Do not reproduce or redistribute without permission.
        </p>
      </section>

      <section className="mb-4">
        <h2 className="text-xl font-semibold mb-2">4. Disclaimers</h2>
        <p className="text-neutral-400">
          The service is provided "as is". We do not guarantee accuracy or
          availability and are not responsible for third-party content.
        </p>
      </section>

      <section className="mb-4">
        <h2 className="text-xl font-semibold mb-2">
          5. Limitation of Liability
        </h2>
        <p className="text-neutral-400">
          To the maximum extent permitted by law, XIFAU is not liable for
          indirect or consequential losses arising from use of the service.
        </p>
      </section>

      <section className="mb-4">
        <h2 className="text-xl font-semibold mb-2">6. Changes</h2>
        <p className="text-neutral-400">
          We may update these terms occasionally; continued use after changes
          implies acceptance. Check this page for updates.
        </p>
      </section>

      <section className="mb-6">
        <h2 className="text-xl font-semibold mb-2">7. Contact</h2>
        <p className="text-neutral-400">
          If you have questions about these terms, contact us at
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
