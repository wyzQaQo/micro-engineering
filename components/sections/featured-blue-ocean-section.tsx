"use client";

import Link from "next/link";
import { useLocale, useTranslations } from "next-intl";
import { ArrowRight } from "lucide-react";
import { getBlueOceanAttachments } from "@/lib/catalog";
import type { Locale } from "@/i18n/routing";

/**
 * 首页蓝海主打品类专区（微挖液压旋转倾斜器 TR-30 / TR-60 & 滑移林业粉碎机 FM-1500）
 * NOTE: 使用 .cq-card 容器查询与 .cv-auto 渲染跳过优化。
 */
export default function FeaturedBlueOceanSection() {
  const t = useTranslations("featuredBlueOcean");
  const locale = useLocale() as Locale;
  const featured = getBlueOceanAttachments();

  return (
    <section className="cv-auto border-b border-[rgba(148,163,184,0.12)] bg-[#0f172a] py-20 md:py-24">
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <div className="mb-12 max-w-3xl">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#f59e0b]">
            {t("eyebrow")}
          </p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-white md:text-4xl">
            {t("title")}
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#94a3b8]">
            {t("subtitle")}{" "}
            <Link
              href={`/${locale}/attachments/fm-1500-skid-steer-forestry-mulcher/`}
              className="text-[#f59e0b] hover:underline"
            >
              {t("subtitleLink")}
            </Link>
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {featured.map((product) => (
            <article
              key={product.slug}
              className="cq-card group flex flex-col overflow-hidden rounded-2xl border border-[rgba(245,158,11,0.22)] bg-[#111827] transition-colors hover:border-[#f59e0b]/55"
            >
              <Link
                href={`/${locale}/attachments/${product.slug}/`}
                className="relative block aspect-[4/3] overflow-hidden bg-[#1a2332]"
              >
                <img
                  src={product.image}
                  alt={product.imageAlt[locale]}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <span className="absolute left-3.5 top-3.5 rounded-full bg-[#f59e0b] px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#0a0f1a]">
                  {product.sku} · {t("badge")}
                </span>
              </Link>

              <div className="flex flex-1 flex-col p-6">
                <h3 className="text-xl font-semibold text-white">
                  <Link
                    href={`/${locale}/attachments/${product.slug}/`}
                    className="transition-colors hover:text-[#f59e0b]"
                  >
                    {product.name[locale]}
                  </Link>
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#94a3b8]">
                  {product.summary[locale]}
                </p>

                <dl className="cq-spec-grid mt-5 grid grid-cols-1 gap-2.5 rounded-xl border border-[rgba(148,163,184,0.12)] bg-[#0a0f1a]/75 p-3.5 text-xs">
                  <div>
                    <dt className="text-[#64748b]">{t("carrierLabel")}</dt>
                    <dd className="mt-0.5 font-mono font-semibold text-white">
                      {product.carrierRange}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[#64748b]">{t("flowLabel")}</dt>
                    <dd className="mt-0.5 font-mono font-semibold text-white">
                      {product.hydraulicFlow}
                    </dd>
                  </div>
                  <div className="sm:col-span-2">
                    <dt className="text-[#64748b]">{t("pressureLabel")}</dt>
                    <dd className="mt-0.5 font-mono font-semibold text-[#f59e0b]">
                      {product.maxPressure} · {product.weight}
                    </dd>
                  </div>
                </dl>

                <div className="mt-6 flex items-center justify-between gap-3 pt-2">
                  <Link
                    href={`/${locale}/attachments/${product.slug}/`}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#f59e0b] transition-colors hover:text-[#fbbf24]"
                  >
                    {t("viewSpecs")}
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                  <Link
                    href={`/${locale}/rfq/?product=${product.slug}`}
                    className="rounded-lg border border-[rgba(148,163,184,0.2)] px-3 py-1.5 text-xs font-medium text-[#e2e8f0] transition-colors hover:border-[#f59e0b] hover:text-white"
                  >
                    {t("requestMatch")}
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
