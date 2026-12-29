"use client";

import { useTranslations, useLocale } from "next-intl";
import Link from "next/link";
import { industriesData } from "@/lib/industries";
import type { Locale } from "@/i18n/routing";

export default function IndustriesSection() {
  const t = useTranslations("industries");
  const locale = useLocale() as Locale;

  return (
    <section className="cv-auto bg-[#111827] py-20 md:py-24">
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <div className="mb-12 max-w-2xl">
          <h2 className="text-3xl font-semibold tracking-tight text-white md:text-4xl">
            {t("title")}
          </h2>
          <p className="mt-3 text-base text-[#94a3b8]">{t("subtitle")}</p>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {industriesData.map((industry) => (
            <Link
              key={industry.slug}
              href={`/${locale}/industries/${industry.slug}/`}
              className="cq-card group flex flex-col overflow-hidden rounded-xl border border-[rgba(148,163,184,0.14)] bg-[#1a2332] transition-colors hover:border-[#f59e0b]/45"
            >
              <div className="aspect-[3/2] overflow-hidden bg-[#0a0f1a]">
                <img
                  src={industry.image}
                  alt={industry.imageAlt[locale]}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="flex flex-1 flex-col p-5">
                <h3 className="text-lg font-semibold text-white transition-colors group-hover:text-[#f59e0b]">
                  {industry.title[locale]}
                </h3>
                <p className="mt-2 line-clamp-2 text-sm text-[#94a3b8]">
                  {industry.summary[locale]}
                </p>
                <p className="mt-auto pt-4 text-sm font-medium text-[#f59e0b]">
                  {t("explore")} &rarr;
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
