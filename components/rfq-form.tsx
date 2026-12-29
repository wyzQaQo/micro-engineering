"use client";

import { useState, type FormEvent } from "react";
import { useLocale, useTranslations } from "next-intl";
import { Mail, MessageCircle, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { attachmentsCatalog } from "@/lib/catalog";
import { siteConfig, buildWhatsAppUrl } from "@/lib/site-config";
import type { Locale } from "@/i18n/routing";

interface RfqFormProps {
  defaultProductSlug?: string;
}

/**
 * 工程询盘表单组件
 * NOTE: 结合 CSS :user-invalid / :has(:user-invalid) 延迟校验与 textarea field-sizing: content，
 *       无后端存储依赖，验证后直接生成结构化 mailto 与 WhatsApp 技术询盘通道。
 */
export default function RfqForm({ defaultProductSlug }: RfqFormProps) {
  const t = useTranslations("rfqForm");
  const locale = useLocale() as Locale;

  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [email, setEmail] = useState("");
  const [productSlug, setProductSlug] = useState(
    defaultProductSlug || attachmentsCatalog[0].slug
  );
  const [carrier, setCarrier] = useState("");
  const [quantity, setQuantity] = useState("");
  const [notes, setNotes] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const selectedProduct =
    attachmentsCatalog.find((p) => p.slug === productSlug) || attachmentsCatalog[0];

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!event.currentTarget.checkValidity()) {
      event.currentTarget.reportValidity();
      return;
    }
    setSubmitted(true);
  };

  const summaryBody = [
    `100Attach Technical RFQ (${locale.toUpperCase()})`,
    `Attachment: ${selectedProduct.sku} - ${selectedProduct.name.en}`,
    `Contact: ${name}${company ? ` (${company})` : ""}`,
    `Work Email: ${email}`,
    `Carrier & Flow: ${carrier}`,
    quantity ? `Quantity & Port: ${quantity}` : "",
    notes ? `Notes: ${notes}` : "",
  ]
    .filter(Boolean)
    .join("\n");

  const mailtoHref = `mailto:${siteConfig.email}?subject=${encodeURIComponent(
    `RFQ: ${selectedProduct.sku} - ${company || name}`
  )}&body=${encodeURIComponent(summaryBody)}`;

  const waHref = buildWhatsAppUrl(summaryBody);

  if (submitted) {
    return (
      <div className="rounded-2xl border border-[#10b981]/35 bg-[#111827] p-6 md:p-8">
        <div className="flex items-center gap-3 text-[#10b981]">
          <CheckCircle2 className="h-6 w-6 shrink-0" aria-hidden="true" />
          <h2 className="text-xl font-semibold text-white">{t("successTitle")}</h2>
        </div>
        <p className="mt-2 text-sm text-[#94a3b8]">{t("successBody")}</p>

        <pre className="mt-4 overflow-x-auto whitespace-pre-wrap rounded-xl border border-[rgba(148,163,184,0.16)] bg-[#0a0f1a] p-4 font-mono text-xs leading-relaxed text-[#cbd5e1]">
          {summaryBody}
        </pre>

        <div className="mt-6 flex flex-wrap gap-3">
          <Button
            asChild
            className="bg-[#f59e0b] font-semibold text-[#0a0f1a] hover:bg-[#f59e0b]/90"
          >
            <a href={mailtoHref}>
              <Mail className="mr-2 h-4 w-4" aria-hidden="true" />
              {t("sendEmailCta")}
            </a>
          </Button>
          <Button
            asChild
            className="bg-[#10b981] font-semibold text-[#0a0f1a] hover:bg-[#10b981]/90"
          >
            <a href={waHref} target="_blank" rel="noopener noreferrer">
              <MessageCircle className="mr-2 h-4 w-4" aria-hidden="true" />
              {t("sendWhatsAppCta")}
            </a>
          </Button>
          <Button
            type="button"
            variant="outline"
            onClick={() => setSubmitted(false)}
            className="border-[#475569] text-white hover:bg-[#1a2332]"
          >
            {t("resetCta")}
          </Button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl border border-[rgba(148,163,184,0.16)] bg-[#111827] p-6 md:p-8"
    >
      <h2 className="text-2xl font-semibold text-white">{t("title")}</h2>
      <p className="mt-2 text-sm text-[#94a3b8]">{t("subtitle")}</p>

      <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2">
        <div className="form-field space-y-1.5">
          <label htmlFor="rfq-name" className="block text-sm font-medium text-[#e2e8f0]">
            {t("nameLabel")} *
          </label>
          <input
            id="rfq-name"
            name="name"
            type="text"
            required
            autoComplete="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder={t("namePlaceholder")}
            className="w-full rounded-lg border border-[rgba(148,163,184,0.2)] bg-[#0a0f1a] px-3.5 py-2.5 text-sm text-white placeholder:text-[#64748b] focus:border-[#f59e0b] focus:outline-none"
          />
          <p className="field-error-hint hidden text-xs text-[#ef4444]">
            {t("requiredError")}
          </p>
        </div>

        <div className="form-field space-y-1.5">
          <label htmlFor="rfq-company" className="block text-sm font-medium text-[#e2e8f0]">
            {t("companyLabel")}
          </label>
          <input
            id="rfq-company"
            name="company"
            type="text"
            autoComplete="organization"
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            placeholder={t("companyPlaceholder")}
            className="w-full rounded-lg border border-[rgba(148,163,184,0.2)] bg-[#0a0f1a] px-3.5 py-2.5 text-sm text-white placeholder:text-[#64748b] focus:border-[#f59e0b] focus:outline-none"
          />
        </div>

        <div className="form-field space-y-1.5">
          <label htmlFor="rfq-email" className="block text-sm font-medium text-[#e2e8f0]">
            {t("emailLabel")} *
          </label>
          <input
            id="rfq-email"
            name="email"
            type="email"
            required
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder={t("emailPlaceholder")}
            className="w-full rounded-lg border border-[rgba(148,163,184,0.2)] bg-[#0a0f1a] px-3.5 py-2.5 text-sm text-white placeholder:text-[#64748b] focus:border-[#f59e0b] focus:outline-none"
          />
          <p className="field-error-hint hidden text-xs text-[#ef4444]">
            {t("emailError")}
          </p>
        </div>

        <div className="form-field space-y-1.5">
          <label htmlFor="rfq-product" className="block text-sm font-medium text-[#e2e8f0]">
            {t("productLabel")} *
          </label>
          <select
            id="rfq-product"
            name="product"
            required
            value={productSlug}
            onChange={(e) => setProductSlug(e.target.value)}
            className="w-full rounded-lg border border-[rgba(148,163,184,0.2)] bg-[#0a0f1a] px-3.5 py-2.5 text-sm text-white focus:border-[#f59e0b] focus:outline-none"
          >
            {attachmentsCatalog.map((item) => (
              <option key={item.slug} value={item.slug}>
                {item.sku} — {item.name[locale]}
              </option>
            ))}
          </select>
        </div>

        <div className="form-field space-y-1.5 md:col-span-2">
          <label htmlFor="rfq-carrier" className="block text-sm font-medium text-[#e2e8f0]">
            {t("carrierLabel")} *
          </label>
          <input
            id="rfq-carrier"
            name="carrier"
            type="text"
            required
            value={carrier}
            onChange={(e) => setCarrier(e.target.value)}
            placeholder={t("carrierPlaceholder")}
            className="w-full rounded-lg border border-[rgba(148,163,184,0.2)] bg-[#0a0f1a] px-3.5 py-2.5 text-sm text-white placeholder:text-[#64748b] focus:border-[#f59e0b] focus:outline-none"
          />
          <p className="field-error-hint hidden text-xs text-[#ef4444]">
            {t("requiredError")}
          </p>
        </div>

        <div className="form-field space-y-1.5 md:col-span-2">
          <label htmlFor="rfq-qty" className="block text-sm font-medium text-[#e2e8f0]">
            {t("quantityLabel")}
          </label>
          <input
            id="rfq-qty"
            name="quantity"
            type="text"
            value={quantity}
            onChange={(e) => setQuantity(e.target.value)}
            placeholder={t("quantityPlaceholder")}
            className="w-full rounded-lg border border-[rgba(148,163,184,0.2)] bg-[#0a0f1a] px-3.5 py-2.5 text-sm text-white placeholder:text-[#64748b] focus:border-[#f59e0b] focus:outline-none"
          />
        </div>

        <div className="form-field space-y-1.5 md:col-span-2">
          <label htmlFor="rfq-notes" className="block text-sm font-medium text-[#e2e8f0]">
            {t("notesLabel")}
          </label>
          <textarea
            id="rfq-notes"
            name="notes"
            rows={4}
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder={t("notesPlaceholder")}
            className="w-full rounded-lg border border-[rgba(148,163,184,0.2)] bg-[#0a0f1a] px-3.5 py-2.5 text-sm text-white placeholder:text-[#64748b] focus:border-[#f59e0b] focus:outline-none"
          />
        </div>
      </div>

      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <Button
          type="submit"
          className="bg-[#f59e0b] px-6 py-3 font-semibold text-[#0a0f1a] hover:bg-[#f59e0b]/90"
        >
          {t("submit")}
        </Button>
        <p className="text-xs text-[#94a3b8]">{t("submitMailNote")}</p>
      </div>
    </form>
  );
}
