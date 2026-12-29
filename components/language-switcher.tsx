"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useLocale, useTranslations } from "next-intl";
import { locales, type Locale } from "@/i18n/routing";
import { localeLabels } from "@/lib/site-config";
import { cn } from "@/lib/utils";

interface LanguageSwitcherProps {
  compact?: boolean;
  onSelect?: () => void;
}

/**
 * 顶部与移动端多语言切换器（仅支持 en / de / fr / es，保留当前页面路径）
 */
export default function LanguageSwitcher({ compact = false, onSelect }: LanguageSwitcherProps) {
  const currentLocale = useLocale() as Locale;
  const pathname = usePathname() || `/${currentLocale}/`;
  const t = useTranslations("nav");

  const getLocalePath = (targetLocale: Locale): string => {
    const segments = pathname.split("/");
    if (segments.length > 1 && locales.includes(segments[1] as Locale)) {
      segments[1] = targetLocale;
      const joined = segments.join("/");
      return joined.endsWith("/") ? joined : `${joined}/`;
    }
    return `/${targetLocale}/`;
  };

  return (
    <div
      className={cn(
        "inline-flex items-center rounded-lg border border-[rgba(148,163,184,0.18)] bg-[#111827] p-0.5",
        compact ? "gap-0.5" : "gap-1"
      )}
      role="navigation"
      aria-label={t("language")}
    >
      {locales.map((loc) => {
        const active = loc === currentLocale;
        return (
          <Link
            key={loc}
            href={getLocalePath(loc)}
            hrefLang={localeLabels[loc].hrefLang}
            onClick={onSelect}
            aria-current={active ? "page" : undefined}
            title={localeLabels[loc].native}
            className={cn(
              "rounded-md px-2 py-1 text-xs font-semibold tracking-wide transition-colors",
              active
                ? "bg-[#f59e0b] text-[#0a0f1a]"
                : "text-[#94a3b8] hover:bg-[#1a2332] hover:text-white"
            )}
          >
            {localeLabels[loc].code}
          </Link>
        );
      })}
    </div>
  );
}
