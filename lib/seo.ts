import type { Metadata } from "next";
import { locales, type Locale } from "@/i18n/routing";
import { siteConfig } from "./site-config";

/**
 * 规范化站内路径（统一带前置与后置斜杠，匹配 trailingSlash: true）
 * @param subpath 站内子路径，如 "/attachments/tr-30-tiltrotator" 或 ""
 */
function normalizeSubpath(subpath: string): string {
  if (!subpath || subpath === "/") {
    return "/";
  }
  const clean = subpath.replace(/^\/+|\/+$/g, "");
  return `/${clean}/`;
}

/**
 * 生成指定语言与子路径的绝对 HTTPS URL
 * @param locale 语言代码
 * @param subpath 站内子路径
 */
export function buildAbsoluteUrl(locale: Locale, subpath = ""): string {
  return `${siteConfig.url}/${locale}${normalizeSubpath(subpath)}`;
}

/**
 * 生成严格双向互指的 hreflang + x-default 与自引用绝对 HTTPS canonical
 * @param locale 当前页面语言
 * @param subpath 当前页面相对 locale 的路径
 */
export function buildAlternates(locale: Locale, subpath = ""): NonNullable<Metadata["alternates"]> {
  const languages: Record<string, string> = {};
  for (const loc of locales) {
    languages[loc] = buildAbsoluteUrl(loc, subpath);
  }
  // x-default 指向英文基准页，满足 Google 国际版规范
  languages["x-default"] = buildAbsoluteUrl("en", subpath);

  return {
    canonical: buildAbsoluteUrl(locale, subpath),
    languages,
  };
}

/**
 * 构建带 OpenGraph 与规范链接的页面 Metadata
 */
export function buildPageMetadata(params: {
  locale: Locale;
  subpath?: string;
  title: string;
  description: string;
  ogImage?: string;
}): Metadata {
  const { locale, subpath = "", title, description, ogImage } = params;
  const canonicalUrl = buildAbsoluteUrl(locale, subpath);
  const imageUrl = ogImage
    ? ogImage.startsWith("http")
      ? ogImage
      : `${siteConfig.url}${ogImage}`
    : siteConfig.ogImage;

  return {
    title,
    description,
    alternates: buildAlternates(locale, subpath),
    openGraph: {
      type: "website",
      locale,
      url: canonicalUrl,
      siteName: `${siteConfig.shortName} - ${siteConfig.name}`,
      title,
      description,
      images: [
        {
          url: imageUrl,
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [imageUrl],
    },
  };
}
