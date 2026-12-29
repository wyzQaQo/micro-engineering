"use client";

import Link from "next/link";
import { useTranslations, useLocale } from "next-intl";
import { Separator } from "@/components/ui/separator";
import { siteConfig, buildWhatsAppUrl } from "@/lib/site-config";
import { attachmentsCatalog } from "@/lib/catalog";
import type { Locale } from "@/i18n/routing";

export default function Footer() {
  const t = useTranslations("footer");
  const tn = useTranslations("nav");
  const locale = useLocale() as Locale;

  const localizedHref = (href: string) => {
    const clean = href.replace(/^\/+|\/+$/g, "");
    return clean ? `/${locale}/${clean}/` : `/${locale}/`;
  };

  const featuredFooterProducts = attachmentsCatalog.slice(0, 6);

  return (
    <footer className="cv-auto border-t border-[rgba(148,163,184,0.12)] bg-[#111827]">
      <div className="mx-auto max-w-7xl px-4 py-16 md:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="space-y-4">
            <Link href={`/${locale}/`} className="inline-flex items-center gap-2.5">
              <img
                src="/logo.svg"
                alt="100Attach Micro Engineering logo"
                width={32}
                height={32}
                className="h-8 w-8 rounded-lg"
              />
              <span className="text-xl font-bold tracking-tight text-white">
                100Attach
              </span>
            </Link>
            <p className="text-sm leading-relaxed text-[#94a3b8]">
              {t("tagline")}
            </p>
            <p className="text-xs font-medium text-[#cbd5e1]">
              {t("exportNote")}
            </p>
          </div>

          {/* Attachments */}
          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-white">
              {t("products")}
            </h3>
            <ul className="space-y-2.5">
              {featuredFooterProducts.map((item) => (
                <li key={item.slug}>
                  <Link
                    href={localizedHref(`/attachments/${item.slug}`)}
                    className="text-sm text-[#94a3b8] transition-colors hover:text-white"
                  >
                    {item.shortTitle[locale]}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href={localizedHref("/attachments")}
                  className="text-sm font-medium text-[#f59e0b] transition-colors hover:underline"
                >
                  {tn("allProducts")} &rarr;
                </Link>
              </li>
            </ul>
          </div>

          {/* Engineering & Support */}
          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-white">
              {t("company")}
            </h3>
            <ul className="space-y-2.5">
              <li>
                <Link
                  href={localizedHref("/solutions")}
                  className="text-sm text-[#94a3b8] transition-colors hover:text-white"
                >
                  {tn("solutions")}
                </Link>
              </li>
              <li>
                <Link
                  href={localizedHref("/about")}
                  className="text-sm text-[#94a3b8] transition-colors hover:text-white"
                >
                  {tn("about")}
                </Link>
              </li>
              <li>
                <Link
                  href={localizedHref("/contact")}
                  className="text-sm text-[#94a3b8] transition-colors hover:text-white"
                >
                  {tn("contact")}
                </Link>
              </li>
              <li>
                <Link
                  href={localizedHref("/rfq")}
                  className="text-sm text-[#94a3b8] transition-colors hover:text-white"
                >
                  {tn("getQuote")}
                </Link>
              </li>
            </ul>
          </div>

          {/* Direct Sales Desk */}
          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-white">
              {t("contact")}
            </h3>
            <ul className="space-y-3 text-sm text-[#94a3b8]">
              <li>
                <span className="block text-xs uppercase tracking-wider text-[#64748b]">
                  {t("emailLabel")}
                </span>
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="font-medium text-white transition-colors hover:text-[#f59e0b]"
                >
                  {siteConfig.email}
                </a>
              </li>
              <li>
                <span className="block text-xs uppercase tracking-wider text-[#64748b]">
                  {t("whatsappLabel")}
                </span>
                <a
                  href={buildWhatsAppUrl("Hello 100Attach, I need a hydraulic attachment quote.")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-white transition-colors hover:text-[#10b981]"
                >
                  {siteConfig.whatsappDisplay}
                </a>
              </li>
              <li className="text-xs text-[#64748b]">
                {siteConfig.domain}
              </li>
            </ul>
          </div>
        </div>

        <Separator className="my-8 bg-[rgba(148,163,184,0.12)]" />

        <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
          <p className="text-xs text-[#94a3b8]">
            &copy; {new Date().getFullYear()} {t("copyright")}
          </p>
          <div className="flex gap-6">
            <Link
              href={localizedHref("/privacy-policy")}
              className="text-xs text-[#94a3b8] transition-colors hover:text-white"
            >
              {t("privacy")}
            </Link>
            <Link
              href={localizedHref("/terms-of-service")}
              className="text-xs text-[#94a3b8] transition-colors hover:text-white"
            >
              {t("terms")}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
