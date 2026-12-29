import type { Locale } from "@/i18n/routing";

/**
 * 全站基础站点配置与统一海外联系渠道
 * NOTE: 所有邮箱与 WhatsApp 入口均从此模块引用，确保全站口径一致。
 */
export const siteConfig = {
  name: "Micro Engineering Machinery",
  shortName: "100Attach",
  domain: "100attach.com",
  url: "https://100attach.com",
  email: "sales@100attach.com",
  whatsappDisplay: "+1 (786) 408-2951",
  whatsappDigits: "17864082951",
  whatsappBaseUrl: "https://wa.me/17864082951",
  ogImage: "https://100attach.com/images/hero-excavator-attachment.jpg",
  logoUrl: "https://100attach.com/logo.svg",
} as const;

export const localeLabels: Record<Locale, { code: string; native: string; hrefLang: string }> = {
  en: { code: "EN", native: "English", hrefLang: "en" },
  de: { code: "DE", native: "Deutsch", hrefLang: "de" },
  fr: { code: "FR", native: "Français", hrefLang: "fr" },
  es: { code: "ES", native: "Español", hrefLang: "es" },
};

/**
 * 构造预填消息的 WhatsApp 深链
 * @param message 预填咨询内容
 * @returns 完整 WhatsApp 链接
 */
export function buildWhatsAppUrl(message: string): string {
  return `${siteConfig.whatsappBaseUrl}?text=${encodeURIComponent(message)}`;
}
