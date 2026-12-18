import type { NextConfig } from 'next';
import { IMAGE_REMOTE_PATTERNS } from './lib/constants';

const nextConfig: NextConfig = {
  reactCompiler: true,
  agentRules: false,
  experimental: {
    agentUpgrade: false,
  },
  images: {
    remotePatterns: IMAGE_REMOTE_PATTERNS,
  },
  allowedDevOrigins: process.env.NEXT_DEV_ORIGIN
    ? [process.env.NEXT_DEV_ORIGIN]
    : [],
};

export default nextConfig;
