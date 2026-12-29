import { getRequestConfig } from "next-intl/server";
import { routing, type Locale } from "./routing";

// 使用静态映射导入以保证 Cloudflare Edge / OpenNext 打包稳定，避免动态路径解析失败
import enMessages from "../messages/en.json";
import deMessages from "../messages/de.json";
import frMessages from "../messages/fr.json";
import esMessages from "../messages/es.json";

const messageMap: Record<Locale, typeof enMessages> = {
  en: enMessages,
  de: deMessages,
  fr: frMessages,
  es: esMessages,
};

export default getRequestConfig(async ({ requestLocale }) => {
  let locale = await requestLocale;

  if (!locale || !routing.locales.includes(locale as Locale)) {
    locale = routing.defaultLocale;
  }

  return {
    locale,
    messages: messageMap[locale as Locale],
  };
});
