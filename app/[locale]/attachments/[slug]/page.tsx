import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { ArrowLeft, CheckCircle2, MessageCircle } from "lucide-react";
import { locales, type Locale } from "@/i18n/routing";
import { attachmentsCatalog, getAttachmentBySlug } from "@/lib/catalog";
import { productLink, renderLink } from "@/lib/internal-links";
import { buildAbsoluteUrl, buildPageMetadata } from "@/lib/seo";
import { siteConfig, buildWhatsAppUrl } from "@/lib/site-config";
import PageShell from "@/components/page-shell";
import { Button } from "@/components/ui/button";

export function generateStaticParams() {
  const list: Array<{ locale: Locale; slug: string }> = [];
  for (const locale of locales) {
    for (const item of attachmentsCatalog) {
      list.push({ locale, slug: item.slug });
    }
  }
  return list;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  const typedLocale = locale as Locale;
  const product = getAttachmentBySlug(slug);
  if (!product) {
    return {};
  }

  return buildPageMetadata({
    locale: typedLocale,
    subpath: `/attachments/${product.slug}`,
    title: product.seoTitle[typedLocale],
    description: product.seoDescription[typedLocale],
    ogImage: product.image,
  });
}

export default async function AttachmentDetailPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  const typedLocale = locale as Locale;
  setRequestLocale(locale);

  const product = getAttachmentBySlug(slug);
  if (!product) {
    notFound();
  }

  const t = await getTranslations({ locale: typedLocale, namespace: "productDetail" });
  const related = attachmentsCatalog
    .filter((item) => item.slug !== product.slug)
    .slice(0, 3);

  const waHref = buildWhatsAppUrl(
    `Hello 100Attach, I need specs and FOB/CIF quote for ${product.sku} (${product.name.en}).`
  );

  const productSchema = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name[typedLocale],
    sku: product.sku,
    description: product.summary[typedLocale],
    image: `${siteConfig.url}${product.image}`,
    brand: {
      "@type": "Brand",
      name: siteConfig.shortName,
    },
    url: buildAbsoluteUrl(typedLocale, `/attachments/${product.slug}`),
  };

  return (
    <PageShell>
      <script type="application/ld+json">{JSON.stringify(productSchema)}</script>

      <section className="border-b border-[rgba(148,163,184,0.12)] bg-[#0a0f1a] py-12 md:py-16">
        <div className="mx-auto max-w-7xl px-4 md:px-8">
          <Link
            href={`/${typedLocale}/attachments/`}
            className="inline-flex items-center gap-2 text-sm text-[#94a3b8] transition-colors hover:text-[#f59e0b]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            {t("backToCatalog")}
          </Link>

          <div className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <div className="aspect-[4/3] overflow-hidden rounded-2xl border border-[rgba(148,163,184,0.16)] bg-[#111827]">
                <img
                  src={product.image}
                  alt={product.imageAlt[typedLocale]}
                  className="h-full w-full object-cover"
                />
              </div>
            </div>

            <div className="flex flex-col justify-center lg:col-span-6">
              <span className="inline-block w-fit rounded-full bg-[#f59e0b]/15 px-3 py-1 font-mono text-xs font-semibold uppercase tracking-wider text-[#f59e0b]">
                SKU {product.sku} · {product.carrierRange}
              </span>

              <h1 className="mt-4 text-3xl font-bold tracking-tight text-white md:text-4xl">
                {product.name[typedLocale]}
              </h1>

              <p className="mt-4 text-base leading-relaxed text-[#cbd5e1]">
                {product.summary[typedLocale]}{" "}
                {product.internalLinks.first.map((entry) => {
                  const linked = productLink(entry.slug, entry.anchor);
                  return renderLink(linked, typedLocale);
                })}
              </p>

              <p className="mt-2 text-base leading-relaxed text-[#cbd5e1]">
                {product.internalLinks.second.map((entry) => {
                  const linked = productLink(entry.slug, entry.anchor);
                  return renderLink(linked, typedLocale);
                })}
              </p>

              <div className="mt-6 grid grid-cols-2 gap-3 rounded-xl border border-[rgba(148,163,184,0.14)] bg-[#111827] p-4 sm:grid-cols-3">
                <div>
                  <p className="text-[11px] uppercase tracking-wider text-[#64748b]">Flow</p>
                  <p className="mt-1 font-mono text-sm font-semibold text-white">
                    {product.hydraulicFlow}
                  </p>
                </div>
                <div>
                  <p className="text-[11px] uppercase tracking-wider text-[#64748b]">Pressure</p>
                  <p className="mt-1 font-mono text-sm font-semibold text-[#f59e0b]">
                    {product.maxPressure}
                  </p>
                </div>
                <div>
                  <p className="text-[11px] uppercase tracking-wider text-[#64748b]">Weight</p>
                  <p className="mt-1 font-mono text-sm font-semibold text-white">
                    {product.weight}
                  </p>
                </div>
              </div>

              <div className="mt-7 flex flex-wrap gap-3">
                <Button
                  asChild
                  className="bg-[#f59e0b] px-6 py-3 font-semibold text-[#0a0f1a] hover:bg-[#f59e0b]/90"
                >
                  <Link href={`/${typedLocale}/rfq/?product=${product.slug}`}>
                    {t("quoteThis")}
                  </Link>
                </Button>
                <Button
                  asChild
                  variant="outline"
                  className="border-[#10b981]/50 text-[#10b981] hover:bg-[#10b981]/15 hover:text-white"
                >
                  <a href={waHref} target="_blank" rel="noopener noreferrer">
                    <MessageCircle className="mr-2 h-4 w-4" aria-hidden="true" />
                    {t("whatsappThis")}
                  </a>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Technical Specs & Checklist */}
      <section className="cv-auto bg-[#0f172a] py-16">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 md:px-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h2 className="text-2xl font-semibold text-white">{t("specsTitle")}</h2>
            <div className="mt-5 overflow-x-auto rounded-xl border border-[rgba(148,163,184,0.16)] bg-[#111827]">
              <table className="w-full border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-[rgba(148,163,184,0.14)] bg-[#1a2332]">
                    <th className="px-4 py-3 font-semibold text-white">{t("specParam")}</th>
                    <th className="px-4 py-3 font-semibold text-white">{t("specValue")}</th>
                  </tr>
                </thead>
                <tbody>
                  {product.specs.map((row) => (
                    <tr
                      key={row.label.en}
                      className="border-b border-[rgba(148,163,184,0.08)] last:border-b-0"
                    >
                      <td className="px-4 py-3 text-[#94a3b8]">{row.label[typedLocale]}</td>
                      <td className="px-4 py-3 font-mono font-medium text-white">
                        {row.value}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <h2 className="mt-10 text-2xl font-semibold text-white">{t("featuresTitle")}</h2>
            <ul className="mt-4 space-y-3">
              {product.features[typedLocale].map((feat) => (
                <li key={feat} className="flex items-start gap-3 text-sm leading-relaxed text-[#cbd5e1]">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#10b981]" aria-hidden="true" />
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-6 lg:col-span-5">
            <div className="rounded-2xl border border-[rgba(148,163,184,0.16)] bg-[#111827] p-6">
              <h2 className="text-xl font-semibold text-white">{t("applicationsTitle")}</h2>
              <ul className="mt-4 space-y-2.5 text-sm text-[#cbd5e1]">
                {product.applications[typedLocale].map((app) => (
                  <li key={app} className="flex items-start gap-2.5">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#f59e0b]" />
                    <span>{app}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-[rgba(245,158,11,0.28)] bg-[#111827] p-6">
              <h2 className="text-xl font-semibold text-white">{t("selectionTitle")}</h2>
              <ul className="mt-4 space-y-2.5 text-sm text-[#cbd5e1]">
                {product.selectionChecklist[typedLocale].map((chk) => (
                  <li key={chk} className="flex items-start gap-2.5">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#10b981]" />
                    <span>{chk}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Related Attachments */}
      <section className="cv-auto border-t border-[rgba(148,163,184,0.12)] bg-[#0a0f1a] py-16">
        <div className="mx-auto max-w-7xl px-4 md:px-8">
          <h2 className="text-2xl font-semibold text-white">{t("relatedTitle")}</h2>
          <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-3">
            {related.map((item) => (
              <Link
                key={item.slug}
                href={`/${typedLocale}/attachments/${item.slug}/`}
                className="cq-card group overflow-hidden rounded-xl border border-[rgba(148,163,184,0.14)] bg-[#111827] transition-colors hover:border-[#f59e0b]/50"
              >
                <div className="aspect-[4/3] overflow-hidden bg-[#1a2332]">
                  <img
                    src={item.image}
                    alt={item.imageAlt[typedLocale]}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-4">
                  <p className="font-mono text-xs text-[#f59e0b]">{item.sku}</p>
                  <h3 className="mt-1 text-base font-semibold text-white">
                    {item.name[typedLocale]}
                  </h3>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </PageShell>
  );
}
