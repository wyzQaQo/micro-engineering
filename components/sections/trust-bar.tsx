"use client";

import { useLocale, useTranslations } from "next-intl";
import Link from "next/link";

const carrierBrands = [
  "Kubota",
  "Bobcat",
  "Takeuchi",
  "CAT",
  "JCB",
  "Komatsu",
  "Yanmar",
];

export default function TrustBar() {
  const t = useTranslations("trustBar");
  const locale = useLocale();

  return (
    <section className="border-y border-[rgba(148,163,184,0.12)] bg-[#111827]">
      <div className="mx-auto max-w-7xl px-4 py-8 md:px-8">
        <p className="mb-5 text-center text-sm text-[#94a3b8]">
          {t("text")}{" "}
          <Link
            href={`/${locale}/attachments/quick-coupler/`}
            className="text-[#f59e0b] hover:underline"
          >
            {t("textLink")}
          </Link>
        </p>
        <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3 md:gap-x-12">
          {carrierBrands.map((brand) => (
            <span
              key={brand}
              className="font-mono text-sm font-semibold uppercase tracking-widest text-[#cbd5e1]/80 transition-colors hover:text-[#f59e0b]"
            >
              {brand}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
