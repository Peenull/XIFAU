/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    // Simple and robust: explicit domains
    domains: [
      "res.cloudinary.com",
      "firebasestorage.googleapis.com",
      // add others you actually use
    ],

    // Or, if you truly need wildcards:
    remotePatterns: [
      {
        protocol: "https",
        hostname: "*", // not "**"
      },
    ],

    // Optional: if you’re hitting odd providers or query-heavy URLs
    // unoptimized: true, // disables optimization but still renders
  },
};

export default nextConfig;
