import "./globals.css";
import Director from "./Components/General/Director";
import ActivateSW from "./Components/General/ActivateSW";

export const viewport = { themeColor: "#000000" };

export const metadata = {
  title: "XIFAU",
  description:
    "Share Your Creativity with the world. A dedicated platform for local designers and business owners in Cameroon to display their products and connect with customers effortlessly.",
  manifest: "/manifest.json",
  icons: { apple: "/icons/icon-192.png" },
};

export default function RootLayout({ children }) {
  return (
    <>
      <ActivateSW />
      <html lang="en" suppressHydrationWarning>
        <body className="bg-black text-white">
          <Director>{children}</Director>
        </body>
      </html>
    </>
  );
}
