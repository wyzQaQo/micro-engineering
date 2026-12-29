"use client";

import { useTranslations } from "next-intl";
import { ChevronDown } from "lucide-react";

const faqKeys = ["1", "2", "3", "4"] as const;

/**
 * 原生 <details>/<summary> 技术选型 FAQ 模块
 * NOTE: 结合 globals.css 中的 interpolate-size: allow-keywords 与 ::details-content 实现纯 CSS 平滑展开。
 */
export default function FaqSection() {
  const t = useTranslations("faq");

  return (
    <section className="cv-auto bg-[#0a0f1a] py-20 md:py-24">
      <div className="mx-auto max-w-4xl px-4 md:px-8">
        <div className="mb-10">
          <h2 className="text-3xl font-semibold tracking-tight text-white md:text-4xl">
            {t("title")}
          </h2>
          <p className="mt-3 text-base text-[#94a3b8]">{t("subtitle")}</p>
        </div>

        <div className="space-y-3">
          {faqKeys.map((idx) => (
            <details
              key={idx}
              className="mwg-details group rounded-xl border border-[rgba(148,163,184,0.16)] bg-[#111827] open:border-[#f59e0b]/45"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 text-left text-base font-semibold text-white marker:content-none">
                <span>{t(`q${idx}`)}</span>
                <ChevronDown
                  className="h-5 w-5 shrink-0 text-[#f59e0b] transition-transform duration-200 group-open:rotate-180"
                  aria-hidden="true"
                />
              </summary>
              <div className="border-t border-[rgba(148,163,184,0.1)] px-5 py-4 text-sm leading-relaxed text-[#cbd5e1]">
                <p>{t(`a${idx}`)}</p>
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
