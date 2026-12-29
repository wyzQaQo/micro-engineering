import type { MetadataRoute } from "next";
import { locales } from "@/i18n/routing";
import { attachmentsCatalog } from "@/lib/catalog";
import { industriesData } from "@/lib/industries";
import { buildAbsoluteUrl } from "@/lib/seo";

/**
 * 全站多语言 XML Sitemap（仅包含 en / de / fr / es，不含 zh）
 * 覆盖首页、产品目录、全 11 款属具详情页（含蓝海 Tiltrotator 与 Forestry Mulcher）、
 * 6 大行业应用页、选型方案、质量与关于、联系与 RFQ、隐私与条款。
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const staticSubpaths: Array<{ path: string; priority: number; changeFrequency: "weekly" | "monthly" }> = [
    { path: "", priority: 1.0, changeFrequency: "weekly" },
    { path: "/attachments", priority: 0.95, changeFrequency: "weekly" },
    { path: "/solutions", priority: 0.85, changeFrequency: "monthly" },
    { path: "/about", priority: 0.75, changeFrequency: "monthly" },
    { path: "/contact", priority: 0.8, changeFrequency: "monthly" },
    { path: "/rfq", priority: 0.85, changeFrequency: "monthly" },
    { path: "/privacy-policy", priority: 0.3, changeFrequency: "monthly" },
    { path: "/terms-of-service", priority: 0.3, changeFrequency: "monthly" },
  ];

  const allSubpaths = [
    ...staticSubpaths,
    ...attachmentsCatalog.map((item) => ({
      path: `/attachments/${item.slug}`,
      priority: item.featuredBlueOcean ? 0.95 : 0.85,
      changeFrequency: "weekly" as const,
    })),
    ...industriesData.map((ind) => ({
      path: `/industries/${ind.slug}`,
      priority: 0.8,
      changeFrequency: "monthly" as const,
    })),
  ];

  const entries: MetadataRoute.Sitemap = [];
  for (const item of allSubpaths) {
    const languages: Record<string, string> = {};
    for (const loc of locales) {
      languages[loc] = buildAbsoluteUrl(loc, item.path);
    }
    languages["x-default"] = buildAbsoluteUrl("en", item.path);

    for (const loc of locales) {
      entries.push({
        url: buildAbsoluteUrl(loc, item.path),
        lastModified: now,
        changeFrequency: item.changeFrequency,
        priority: item.priority,
        alternates: {
          languages,
        },
      });
    }
  }

  return entries;
}
