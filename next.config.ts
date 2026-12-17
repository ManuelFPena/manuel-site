import type { NextConfig } from "next";

// Going public without a real site URL would put https://example.com into every
// canonical, Open Graph and sitemap URL. Stop the build instead.
if (process.env.NEXT_PUBLIC_PUBLIC === "1" && !process.env.NEXT_PUBLIC_SITE_URL) {
  throw new Error("NEXT_PUBLIC_PUBLIC=1 needs NEXT_PUBLIC_SITE_URL (the production URL).");
}

// Static export: the site deploys to any static host (Vercel, Netlify, GitHub Pages, S3).
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
};

export default nextConfig;
