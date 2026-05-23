import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // arm64 環境では Turbopack が動かないため webpack を使用
  // Vercel (x86) 上では問題なし
  images: {
    remotePatterns: [],
  },
};

export default nextConfig;
