export const globDirectory = ".next/static/";
export const globPatterns = ["**/*.{js,css,html,png,jpg,jpeg,svg,gif}"];
export const swDest = "public/sw.js";
export const runtimeCaching = [
  {
    // Cache images
    urlPattern: ({ request }) => request.destination === "image",
    handler: "CacheFirst",
    options: {
      cacheName: "images",
      expiration: {
        maxEntries: 1000, // up to 1000 images
        maxAgeSeconds: 6 * 30 * 24 * 60 * 60, // ~6 months
      },
    },
  },
  {
    // Cache scripts and styles
    urlPattern: ({ request }) =>
      request.destination === "script" || request.destination === "style",
    handler: "StaleWhileRevalidate",
    options: { cacheName: "static-assets" },
  },
  {
    // Cache page navigations
    urlPattern: ({ request }) => request.mode === "navigate",
    handler: "NetworkFirst",
    options: {
      cacheName: "pages",
      networkTimeoutSeconds: 3,
    },
  },
];
