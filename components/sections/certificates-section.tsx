"use client";

import { useTranslations } from "next-intl";
import { ShieldCheck, Gauge, Ruler, Wrench } from "lucide-react";

const items = [
  { key: "item1", Icon: ShieldCheck },
  { key: "item2", Icon: Gauge },
  { key: "item3", Icon: Ruler },
  { key: "item4", Icon: Wrench },
] as const;

/**
 * 出口技术文档与检验保障模块（取代虚构认证徽章，只呈现可验证的工程文档与检验记录）
 */
export default function CertificatesSection() {
  const t = useTranslations("standards");

  return (
    <section className="cv-auto border-y border-[rgba(148,163,184,0.12)] bg-[#111827] py-16 md:py-20">
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <div className="mb-10 max-w-2xl">
          <h2 className="text-2xl font-semibold tracking-tight text-white md:text-3xl">
            {t("title")}
          </h2>
          <p className="mt-2.5 text-sm leading-relaxed text-[#94a3b8]">
            {t("subtitle")}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {items.map(({ key, Icon }) => (
            <div
              key={key}
              className="cq-card flex flex-col gap-3 rounded-xl border border-[rgba(148,163,184,0.14)] bg-[#1a2332] p-6"
            >
              <Icon className="h-7 w-7 text-[#f59e0b]" aria-hidden="true" />
              <h3 className="text-base font-semibold text-white">
                {t(`${key}Title`)}
              </h3>
              <p className="text-sm leading-relaxed text-[#94a3b8]">
                {t(`${key}Desc`)}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
