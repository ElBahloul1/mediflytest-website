/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    // Using local/optimized images only — no remote image domains needed.
    formats: ["image/avif", "image/webp"],
  },
};

export default nextConfig;
