import "./globals.css";
import Director from "./Components/General/Director";

export const metadata = {
  title: "XIFAU",
  description:
    "Share Your Creativity with the world. A dedicated platform for local designers and business owners in Cameroon to display their products and connect with customers effortlessly.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="bg-black text-white">
        <Director>{children}</Director>
      </body>
    </html>
  );
}
