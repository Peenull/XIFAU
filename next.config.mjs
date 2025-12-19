/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "res.cloudinary.com",
      },
      {
        protocol: "https",
        hostname: "firebasestorage.googleapis.com",
      },
      // add more providers you actually use
    ],

    // Optional: if you’re hitting odd providers or query-heavy URLs
    // unoptimized: true, // disables optimization but still renders
  },
};

export default nextConfig;
