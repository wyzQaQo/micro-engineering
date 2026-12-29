import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/site-config";

/**
 * 搜索引擎爬虫规范：开放全站多语言索引并屏蔽无意义构建路径，严禁收录 /zh
 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/api/", "/_next/", "/zh/", "/zh"],
      },
    ],
    sitemap: `${siteConfig.url}/sitemap.xml`,
    host: siteConfig.url,
  };
}
