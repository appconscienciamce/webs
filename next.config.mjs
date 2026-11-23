/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  distDir: process.env.NEXT_DIST_DIR || ".next",
  poweredByHeader: false,
  // The stylesheet was the only render-blocking request of the page.
  // globalNotFound: the bootcamp and the club (/club) each have their own root layout, so the 404 brings its own.
  experimental: { inlineCss: true, globalNotFound: true },
  images: { qualities: [75, 90] },
};

export default nextConfig;
