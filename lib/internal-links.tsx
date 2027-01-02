/**
 * 100Attach 站内正文内链辅助（2027-01-02 内链修复任务）
 *
 * 规则：
 *  - 所有正文内链一律使用 `/${locale}/attachments/<slug>/` 形式（trailingSlash:true，与 sitemap/canonical 口径一致）
 *  - 锚文本必须含产品词（型号/品类/用途），禁用 "Featured" 之类泛词
 *  - 只新增，不删除、不改写原有正文
 *  - 首段/次段各至少 1 条指向站内真实产品页的内链
 */

import Link from "next/link";
import type { Locale } from "@/i18n/routing";
import { attachmentsCatalog, getAttachmentBySlug } from "@/lib/catalog";
import { phaseBAnchors, type PhaseBSentence } from "@/lib/phase-b-links";

export type LinkEntry = { slug: string; anchor: Record<Locale, string> };

/**
 * 按 slug 查找产品并返回本地化锚文本；找不到时回退到产品名。
 */
export function productLink(
  slug: string,
  anchor: Partial<Record<Locale, string>> = {},
): LinkEntry | null {
  const product = getAttachmentBySlug(slug);
  if (!product) {
    return null;
  }
  const fallback = product.shortTitle;
  return {
    slug,
    anchor: {
      en: anchor.en ?? fallback.en,
      de: anchor.de ?? fallback.de,
      fr: anchor.fr ?? fallback.fr,
      es: anchor.es ?? fallback.es,
    },
  };
}

/**
 * 生成一条带本地化锚文本的站内产品内链 JSX 元素。
 * @param entry 由 productLink() 产出的 LinkEntry
 * @param locale 当前语言
 */
export function renderLink(entry: LinkEntry | null, locale: Locale) {
  if (!entry) {
    return null;
  }
  const href = `/${locale}/attachments/${entry.slug}/`;
  return (
    <Link
      key={entry.slug}
      href={href}
      className="text-[#f59e0b] hover:underline"
    >
      {entry.anchor[locale]}
    </Link>
  );
}

/**
 * 生成一条纯文本形式的站内产品内链（用于字符串拼接段落）。
 */
export function linkText(entry: LinkEntry | null, locale: Locale): string {
  if (!entry) {
    return "";
  }
  return `<a href="/${locale}/attachments/${entry.slug}/" class="text-[#f59e0b] hover:underline">${entry.anchor[locale]}</a>`;
}

/**
 * 渲染 Phase B 的一句话产品内链（before + 链接 + after），用于非产品/非行业内容页的
 * 首段 / 次段追加句。锚文本取 phaseBAnchors（含型号），目标为 `/${locale}/attachments/<slug>/`。
 */
export function renderSentence(sentence: PhaseBSentence | undefined, locale: Locale) {
  if (!sentence) {
    return null;
  }
  const anchor = phaseBAnchors[sentence.slug] ?? {};
  const entry = productLink(sentence.slug, anchor);
  if (!entry) {
    return null;
  }
  const before = sentence.before[locale];
  // 法语 élision（l’Attache）与连字符结尾时不补空格
  const joiner = /[’'-]$/.test(before) ? "" : " ";
  return (
    <>
      {before}
      {joiner}
      {renderLink(entry, locale)}
      {sentence.after[locale]}
    </>
  );
}

/**
 * 全部 11 款产品 slug 列表（供「补齐弱内链产品页」遍历）。
 */
export const allProductSlugs = attachmentsCatalog.map((p) => p.slug);

/**
 * 弱内链产品（正文出链 <3 的核心属具），需在各内容页补入链。
 */
export const weakInboundSlugs = [
  "earth-auger",
  "grapple",
  "brush-cutter",
  "trencher",
  "quick-coupler",
  "ripper",
  "compactor-plate",
] as const;
