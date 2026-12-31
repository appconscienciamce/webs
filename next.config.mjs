// Domains whose home is not the bootcamp. Every other path is the same on all of them.
const homes = {
  "conscienciamce.com": "/mce",
  "www.conscienciamce.com": "/mce",
  "club.conscienciamce.com": "/mce",
  "masterclass.conscienciamce.com": "/2027",
};

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  distDir: process.env.NEXT_DIST_DIR || ".next",
  poweredByHeader: false,
  // The stylesheet was the only render-blocking request of the page.
  // globalNotFound: the bootcamp and the club (/club) each have their own root layout, so the 404 brings its own.
  experimental: { inlineCss: true, globalNotFound: true },
  images: { qualities: [75, 90] },
  // The home of the previous site, still linked from outside.
  redirects: async () => [{ source: "/inicio", destination: "/", permanent: false }],
  // beforeFiles: "/" is a real page (the bootcamp), so the domain has to win over it.
  rewrites: async () => ({
    beforeFiles: Object.entries(homes).map(([value, destination]) => ({
      source: "/",
      has: [{ type: "host", value }],
      destination,
    })),
  }),
};

export default nextConfig;
