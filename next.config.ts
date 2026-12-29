import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const withNextIntl = createNextIntlPlugin();

// 启用 trailingSlash 以兼容 Cloudflare OpenNext 静态化与统一规范链接口径
const nextConfig: NextConfig = {
  trailingSlash: true,
  output: "standalone",
  images: {
    unoptimized: true,
  },
};

export default withNextIntl(nextConfig);
