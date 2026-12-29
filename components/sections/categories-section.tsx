"use client";

import { useState } from "react";
import { useTranslations, useLocale } from "next-intl";
import Link from "next/link";
import { attachmentsCatalog, type AttachmentCategory } from "@/lib/catalog";
import type { Locale } from "@/i18n/routing";
import { cn } from "@/lib/utils";

const filterTabs: Array<{ id: "all" | AttachmentCategory; labelKey: string }> = [
  { id: "all", labelKey: "allCategories" },
  { id: "tiltrotators", labelKey: "tiltrotators" },
  { id: "forestry-mulchers", labelKey: "forestryMulchers" },
  { id: "breakers", labelKey: "hydraulicBreaker" },
  { id: "augers", labelKey: "earthAuger" },
  { id: "grapples", labelKey: "grapple" },
  { id: "cutters", labelKey: "brushCutter" },
  { id: "couplers", labelKey: "quickCoupler" },
];

export default function CategoriesSection({ showAllByDefault = false }: { showAllByDefault?: boolean }) {
  const t = useTranslations("categories");
  const locale = useLocale() as Locale;
  const [selected, setSelected] = useState<"all" | AttachmentCategory>("all");

  const filtered =
    selected === "all"
      ? attachmentsCatalog
      : attachmentsCatalog.filter((item) => item.category === selected);

  const visibleItems = showAllByDefault || selected !== "all" ? filtered : filtered.slice(0, 8);

  return (
    <section className="cv-auto bg-[#0a0f1a] py-20 md:py-24">
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <div className="mb-8 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <h2 className="text-3xl font-semibold tracking-tight text-white md:text-4xl">
              {t("title")}
            </h2>
            <p className="mt-3 text-base text-[#94a3b8]">{t("subtitle")}</p>
          </div>
          {!showAllByDefault && (
            <Link
              href={`/${locale}/attachments/`}
              className="text-sm font-semibold text-[#f59e0b] hover:underline"
            >
              {t("browseAll")} &rarr;
            </Link>
          )}
        </div>

        {/* Filter Chips */}
        <div className="mb-8 flex flex-wrap gap-2" role="tablist" aria-label={t("title")}>
          {filterTabs.map((tab) => {
            const active = selected === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelected(tab.id)}
                className={cn(
                  "rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors",
                  active
                    ? "border-[#f59e0b] bg-[#f59e0b] text-[#0a0f1a]"
                    : "border-[rgba(148,163,184,0.2)] bg-[#111827] text-[#cbd5e1] hover:border-[#f59e0b]/50 hover:text-white"
                )}
              >
                {t(tab.labelKey)}
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {visibleItems.map((item) => (
            <Link
              key={item.slug}
              href={`/${locale}/attachments/${item.slug}/`}
              className="cq-card group flex flex-col overflow-hidden rounded-xl border border-[rgba(148,163,184,0.14)] bg-[#111827] transition-colors hover:border-[#f59e0b]/50"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-[#1a2332]">
                <img
                  src={item.image}
                  alt={item.imageAlt[locale]}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <span className="absolute left-3 top-3 rounded-md bg-[#0a0f1a]/85 px-2 py-0.5 font-mono text-[11px] font-semibold text-[#f59e0b]">
                  {item.sku}
                </span>
              </div>
              <div className="flex flex-1 flex-col p-4">
                <h3 className="text-base font-semibold text-white transition-colors group-hover:text-[#f59e0b]">
                  {item.shortTitle[locale]}
                </h3>
                <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-[#94a3b8]">
                  {item.summary[locale]}
                </p>
                <div className="mt-auto flex items-center justify-between pt-4 text-xs">
                  <span className="font-mono text-[#cbd5e1]">{item.carrierRange}</span>
                  <span className="font-semibold text-[#f59e0b]">
                    {t("viewSeries")} &rarr;
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
