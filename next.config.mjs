/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,          // Enable React strict mode
  swcMinify: true,                // Enable faster minification
  images: {
    domains: ["example.com"],     // Allowed external image domains
  },
  env: {
    NEXT_PUBLIC_BASE_URL: "http://localhost:3000", // Custom environment variable
  },
};

export default nextConfig;
