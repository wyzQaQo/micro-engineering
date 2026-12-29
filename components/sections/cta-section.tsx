"use client";

import { useLocale, useTranslations } from "next-intl";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { siteConfig, buildWhatsAppUrl } from "@/lib/site-config";

export default function CTASection() {
  const t = useTranslations("ctaSection");
  const locale = useLocale();

  const waHref = buildWhatsAppUrl(
    "Hello 100Attach, I need carrier compatibility confirmation and pricing for hydraulic attachments."
  );

  return (
    <section className="cv-auto relative overflow-hidden border-t border-[rgba(148,163,184,0.12)] bg-[#0f172a] py-20 md:py-24">
      <div className="relative mx-auto max-w-3xl px-4 text-center md:px-8">
        <div className="flex flex-col items-center gap-6">
          <h2 className="text-3xl font-semibold tracking-tight text-white md:text-4xl">
            {t("title")}
          </h2>
          <p className="max-w-[60ch] text-base leading-relaxed text-[#94a3b8] md:text-lg">
            {t("body")}
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Button
              asChild
              className="bg-[#f59e0b] px-7 py-3 text-base font-semibold text-[#0a0f1a] hover:bg-[#f59e0b]/90"
            >
              <Link href={`/${locale}/rfq/`}>{t("cta")}</Link>
            </Button>
            <Button
              asChild
              variant="outline"
              className="border-[#10b981]/50 text-[#10b981] hover:bg-[#10b981]/15 hover:text-white"
            >
              <a href={waHref} target="_blank" rel="noopener noreferrer">
                {t("whatsapp")}
              </a>
            </Button>
          </div>
          <a
            href={`mailto:${siteConfig.email}`}
            className="text-sm font-medium text-[#cbd5e1] transition-colors hover:text-[#f59e0b]"
          >
            {t("email")}
          </a>
        </div>
      </div>
    </section>
  );
}
