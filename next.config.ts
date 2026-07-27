import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: 'standalone', // Add this line for Vercel deployment
  reactStrictMode: true,
  transpilePackages: ["three", "@react-three/fiber", "@react-three/drei"], // Add all 3D packages
  images: {
    unoptimized: true, // Add this if you have image issues
  },
  // Fix for Three.js in Next.js 15
  webpack: (config) => {
    config.resolve.fallback = { fs: false, path: false };
    return config;
  }
};

export default nextConfig;
