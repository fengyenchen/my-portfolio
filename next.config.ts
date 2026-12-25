import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    // 一分鐘內回到看過的頁面時直接使用瀏覽器端快取，切換不需等待；重新整理仍會取得最新資料
    staleTimes: {
      dynamic: 60,
    },
  },
  images: {
    // 縮圖快取一天，減少重複轉檔的等待
    minimumCacheTTL: 60 * 60 * 24,
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'fengyenchen.github.io',
      },
      {
        protocol: 'https',
        hostname: 'lusxdwrmykhitndhsbwp.supabase.co',
        port: '',
        pathname: '/storage/v1/object/public/**',
      },
    ],
  },
};

export default nextConfig;
