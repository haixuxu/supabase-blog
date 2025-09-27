import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    // 启用预取功能
    optimizePackageImports: ['@supabase/supabase-js'],
  },
  // 确保预取功能正常工作
  compiler: {
    removeConsole: process.env.NODE_ENV === 'production',
  },
};

export default nextConfig;
