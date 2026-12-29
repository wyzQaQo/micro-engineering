"use client";

import Link from "next/link";
import { useLocale, useTranslations } from "next-intl";
import { Mail, MessageCircle, ArrowRight, X } from "lucide-react";
import { siteConfig, buildWhatsAppUrl } from "@/lib/site-config";

const POPOVER_ID = "quick-rfq-popover";

/**
 * 基于现代 Web 平台原生 popover="auto" 的右下角快捷询盘悬浮卡
 * NOTE: 零额外状态库，支持轻点外部或 ESC 自动关闭，直连 sales@100attach.com 与统一 WhatsApp。
 */
export default function QuickRfqPopover() {
  const t = useTranslations("quickRfq");
  const locale = useLocale();

  const waLink = buildWhatsAppUrl(
    "Hello 100Attach engineering team, I would like carrier compatibility & FOB/CIF pricing for hydraulic attachments."
  );

  return (
    <>
      <button
        type="button"
        popoverTarget={POPOVER_ID}
        aria-label={t("triggerLabel")}
        className="fixed bottom-5 right-5 z-50 inline-flex items-center gap-2.5 rounded-full border border-[#f59e0b]/40 bg-[#f59e0b] px-4 py-3 text-sm font-semibold text-[#0a0f1a] shadow-[0_12px_32px_rgba(245,158,11,0.35)] transition-transform hover:scale-[1.03] active:scale-[0.98]"
      >
        <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
        <span>{t("triggerLabel")}</span>
      </button>

      <div
        id={POPOVER_ID}
        popover="auto"
        className="quick-rfq-popover"
        role="dialog"
        aria-labelledby="quick-rfq-heading"
      >
        <div className="mb-3 flex items-start justify-between gap-3">
          <div>
            <p
              id="quick-rfq-heading"
              className="text-base font-semibold text-white"
            >
              {t("title")}
            </p>
            <p className="mt-1 text-xs leading-relaxed text-[#94a3b8]">
              {t("subtitle")}
            </p>
          </div>
          <button
            type="button"
            popoverTarget={POPOVER_ID}
            popoverTargetAction="hide"
            aria-label={t("close")}
            className="rounded-md p-1 text-[#94a3b8] transition-colors hover:bg-[#1e293b] hover:text-white"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="space-y-2.5">
          <a
            href={waLink}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between rounded-xl border border-[#10b981]/30 bg-[#10b981]/10 px-3.5 py-2.5 text-left transition-colors hover:bg-[#10b981]/20"
          >
            <div className="flex items-center gap-2.5">
              <MessageCircle className="h-4 w-4 shrink-0 text-[#10b981]" aria-hidden="true" />
              <div>
                <p className="text-[11px] font-medium uppercase tracking-wider text-[#10b981]">
                  {t("whatsappLabel")}
                </p>
                <p className="text-sm font-semibold text-white">
                  {siteConfig.whatsappDisplay}
                </p>
              </div>
            </div>
            <ArrowRight className="h-4 w-4 shrink-0 text-[#10b981]" aria-hidden="true" />
          </a>

          <a
            href={`mailto:${siteConfig.email}?subject=${encodeURIComponent("100Attach Technical Quote Request")}`}
            className="flex items-center justify-between rounded-xl border border-[rgba(148,163,184,0.18)] bg-[#1a2332] px-3.5 py-2.5 text-left transition-colors hover:border-[#f59e0b]/40 hover:bg-[#1e293b]"
          >
            <div className="flex items-center gap-2.5">
              <Mail className="h-4 w-4 shrink-0 text-[#f59e0b]" aria-hidden="true" />
              <div>
                <p className="text-[11px] font-medium uppercase tracking-wider text-[#94a3b8]">
                  {t("emailLabel")}
                </p>
                <p className="text-sm font-semibold text-white">
                  {siteConfig.email}
                </p>
              </div>
            </div>
            <ArrowRight className="h-4 w-4 shrink-0 text-[#f59e0b]" aria-hidden="true" />
          </a>
        </div>

        <div className="mt-3.5 flex items-center justify-between border-t border-[rgba(148,163,184,0.12)] pt-3">
          <span className="text-[11px] text-[#94a3b8]">{t("responseNote")}</span>
          <Link
            href={`/${locale}/rfq/`}
            className="inline-flex items-center gap-1 text-xs font-semibold text-[#f59e0b] hover:underline"
          >
            {t("openFullForm")}
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </>
  );
}
