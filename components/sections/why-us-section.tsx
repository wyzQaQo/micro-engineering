"use client";

import { useLocale, useTranslations } from "next-intl";
import Link from "next/link";
import { Button } from "@/components/ui/button";

const statKeys = [
  { key: "carrierRange", valueKey: "carrierRangeValue" },
  { key: "pressureTest", valueKey: "pressureTestValue" },
  { key: "quoteTurnaround", valueKey: "quoteTurnaroundValue" },
  { key: "compliance", valueKey: "complianceValue" },
] as const;

export default function WhyUsSection() {
  const t = useTranslations("whyChooseUs");
  const locale = useLocale();

  return (
    <section className="cv-auto bg-[#0a0f1a] py-20 md:py-24">
      <div className="mx-auto flex max-w-7xl flex-col gap-12 px-4 md:flex-row md:items-center md:px-8">
        {/* Left: Copy */}
        <div className="flex flex-1 flex-col gap-5">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#f59e0b]">
            {t("eyebrow")}
          </p>
          <h2 className="max-w-[20ch] text-3xl font-semibold tracking-tight text-white md:text-4xl">
            {t("title")}
          </h2>
          <p className="max-w-[56ch] leading-relaxed text-[#94a3b8]">
            {t("body")}
          </p>
          <div className="pt-2">
            <Button
              asChild
              variant="outline"
              className="border-[#475569] text-white hover:bg-[#1a2332] hover:text-white"
            >
              <Link href={`/${locale}/about/`}>{t("cta")}</Link>
            </Button>
          </div>
        </div>

        {/* Right: Verifiable Engineering Metrics Grid */}
        <div className="flex-1">
          <div className="grid grid-cols-2 gap-4 sm:gap-6">
            {statKeys.map((stat) => (
              <div
                key={stat.key}
                className="cq-card rounded-xl border border-[rgba(148,163,184,0.14)] bg-[#111827] p-6"
              >
                <p className="mb-1.5 font-mono text-2xl font-bold text-[#f59e0b] md:text-3xl">
                  {t(`stats.${stat.valueKey}`)}
                </p>
                <p className="text-sm text-[#94a3b8]">
                  {t(`stats.${stat.key}`)}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
