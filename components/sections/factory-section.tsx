"use client";

import { useLocale, useTranslations } from "next-intl";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { CheckCircledIcon } from "@radix-ui/react-icons";

const features = ["cnc", "welding", "testing", "coating"] as const;

export default function FactorySection() {
  const t = useTranslations("factory");
  const locale = useLocale();

  return (
    <section className="cv-auto bg-[#0a0f1a] py-20 md:py-24">
      <div className="mx-auto flex max-w-7xl flex-col gap-12 px-4 md:flex-row md:items-center md:px-8">
        {/* Left: Real CNC / Fabrication Image */}
        <div className="flex-1">
          <div className="aspect-[4/3] overflow-hidden rounded-2xl border border-[rgba(148,163,184,0.14)] bg-[#111827]">
            <img
              src="/images/cnc-manufacturing.jpg"
              alt={t("imageAlt")}
              loading="lazy"
              className="h-full w-full object-cover"
            />
          </div>
        </div>

        {/* Right: Process Copy */}
        <div className="flex flex-1 flex-col gap-5">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#f59e0b]">
            {t("eyebrow")}
          </p>
          <h2 className="text-3xl font-semibold tracking-tight text-white md:text-4xl">
            {t("title")}
          </h2>
          <p className="leading-relaxed text-[#94a3b8]">{t("body")}</p>

          <ul className="space-y-3 pt-1">
            {features.map((feature) => (
              <li key={feature} className="flex items-start gap-3">
                <CheckCircledIcon
                  className="mt-0.5 h-5 w-5 shrink-0 text-[#10b981]"
                  aria-hidden="true"
                />
                <span className="text-sm text-[#cbd5e1]">
                  {t(`features.${feature}`)}
                </span>
              </li>
            ))}
          </ul>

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
      </div>
    </section>
  );
}
