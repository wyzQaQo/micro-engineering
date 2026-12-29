import { defineRouting } from "next-intl/routing";

// 海外多语言站点核心市场：英语、德语、法语、西班牙语（严禁包含 zh）
export const locales = ["en", "de", "fr", "es"] as const;

export type Locale = (typeof locales)[number];

export const routing = defineRouting({
  locales: [...locales],
  defaultLocale: "en",
  localePrefix: "always",
});
