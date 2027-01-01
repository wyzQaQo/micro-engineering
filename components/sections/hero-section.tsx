"use client";

import { useLocale, useTranslations } from "next-intl";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { motion } from "motion/react";

export default function HeroSection() {
  const t = useTranslations("hero");
  const locale = useLocale();

  return (
    <section className="relative overflow-hidden bg-[#0a0f1a]">
      {/* DotGrid ambient texture */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            "radial-gradient(circle, #94a3b8 1px, transparent 1px)",
          backgroundSize: "24px 24px",
        }}
      />

      <div className="mx-auto flex max-w-7xl flex-col items-center gap-12 px-4 py-16 md:flex-row md:px-8 lg:py-24">
        {/* Left: Copy */}
        <div className="flex flex-1 flex-col items-start gap-6">
          <motion.span
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#f59e0b]"
          >
            {t("eyebrow")}
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="max-w-[20ch] text-4xl font-bold leading-tight tracking-tight text-white md:text-5xl lg:text-[3.35rem]"
          >
            {t("headline")}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.16 }}
            className="max-w-[54ch] text-base leading-relaxed text-[#94a3b8] md:text-lg"
          >
            {t("subtext")}{" "}
            <Link
              href={`/${locale}/attachments/tr-30-mini-excavator-tiltrotator/`}
              className="text-[#f59e0b] hover:underline"
            >
              {t("subtextLink")}
            </Link>
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.24 }}
            className="flex flex-wrap gap-4"
          >
            <Button
              asChild
              className="bg-[#f59e0b] px-6 py-3 text-base font-semibold text-[#0a0f1a] hover:bg-[#f59e0b]/90"
            >
              <Link href={`/${locale}/attachments/`}>{t("ctaPrimary")}</Link>
            </Button>
            <Button
              asChild
              variant="outline"
              className="border-[#475569] px-6 py-3 text-base font-medium text-white hover:bg-[#1a2332] hover:text-white"
            >
              <Link href={`/${locale}/rfq/`}>{t("ctaSecondary")}</Link>
            </Button>
          </motion.div>
        </div>

        {/* Right: Real Jobsite Image */}
        <motion.div
          initial={{ opacity: 0, scale: 1.02 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.12 }}
          className="relative w-full flex-1"
        >
          <div className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-[rgba(148,163,184,0.16)] bg-[#1a2332] shadow-2xl">
            <img
              src="/images/hero-excavator-attachment.jpg"
              alt={t("imageAlt")}
              width={720}
              height={450}
              fetchPriority="high"
              className="h-full w-full object-cover"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-[#0a0f1a]/55 via-transparent to-transparent" />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
