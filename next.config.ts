import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  reactCompiler: true,
  agentRules: false,
  experimental: {
    agentUpgrade: false,
  },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'res.cloudinary.com',
      },
      {
        protocol: 'https',
        hostname: 'ftp.goit.study',
      },
    ],
  },
  allowedDevOrigins: process.env.NEXT_DEV_ORIGIN
    ? [process.env.NEXT_DEV_ORIGIN]
    : [],
};

export default nextConfig;
