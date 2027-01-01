import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { setRequestLocale } from "next-intl/server";
import { locales, type Locale } from "@/i18n/routing";
import { industriesData, getIndustryBySlug } from "@/lib/industries";
import { attachmentsCatalog } from "@/lib/catalog";
import { productLink, renderLink } from "@/lib/internal-links";
import { buildPageMetadata } from "@/lib/seo";
import PageShell from "@/components/page-shell";
import CTASection from "@/components/sections/cta-section";

const labels: Record<Locale, { challenges: string; recommended: string; specsCta: string }> = {
  en: {
    challenges: "Field Challenges & Hydraulic Priorities",
    recommended: "Recommended Hydraulic Attachments",
    specsCta: "Inspect Specs",
  },
  de: {
    challenges: "Baustellenanforderungen & Hydraulikfokus",
    recommended: "Empfohlene hydraulische Anbaugeräte",
    specsCta: "Spezifikationen prüfen",
  },
  fr: {
    challenges: "Enjeux terrain & priorités hydrauliques",
    recommended: "Accessoires hydrauliques recommandés",
    specsCta: "Consulter la fiche",
  },
  es: {
    challenges: "Retos en obra y prioridades hidráulicas",
    recommended: "Implementos hidráulicos recomendados",
    specsCta: "Ver ficha técnica",
  },
};

export function generateStaticParams() {
  const list: Array<{ locale: Locale; slug: string }> = [];
  for (const locale of locales) {
    for (const ind of industriesData) {
      list.push({ locale, slug: ind.slug });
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
  const industry = getIndustryBySlug(slug);
  if (!industry) {
    return {};
  }

  return buildPageMetadata({
    locale: typedLocale,
    subpath: `/industries/${industry.slug}`,
    title: industry.seoTitle[typedLocale],
    description: industry.seoDescription[typedLocale],
    ogImage: industry.image,
  });
}

export default async function IndustryDetailPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  const typedLocale = locale as Locale;
  setRequestLocale(locale);

  const industry = getIndustryBySlug(slug);
  if (!industry) {
    notFound();
  }

  const copy = labels[typedLocale] || labels.en;
  const recommended = attachmentsCatalog.filter((item) =>
    industry.recommendedSlugs.includes(item.slug)
  );

  return (
    <PageShell>
      <section className="border-b border-[rgba(148,163,184,0.12)] bg-[#0a0f1a] py-14 md:py-20">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 md:px-8 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-6">
            <h1 className="text-3xl font-bold tracking-tight text-white md:text-5xl">
              {industry.title[typedLocale]}
            </h1>
            <p className="mt-4 text-base leading-relaxed text-[#cbd5e1]">
              {industry.summary[typedLocale]}{" "}
              {industry.internalLinks.first.map((entry) => {
                const linked = productLink(entry.slug, entry.anchor);
                return renderLink(linked, typedLocale);
              })}
            </p>

            <p className="mt-2 text-base leading-relaxed text-[#cbd5e1]">
              {industry.internalLinks.second.map((entry) => {
                const linked = productLink(entry.slug, entry.anchor);
                return renderLink(linked, typedLocale);
              })}
            </p>

            <h2 className="mt-8 text-lg font-semibold text-[#f59e0b]">
              {copy.challenges}
            </h2>
            <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-[#94a3b8]">
              {industry.challenges[typedLocale].map((ch) => (
                <li key={ch} className="flex items-start gap-2.5">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#f59e0b]" />
                  <span>{ch}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="lg:col-span-6">
            <div className="aspect-[16/10] overflow-hidden rounded-2xl border border-[rgba(148,163,184,0.16)] bg-[#111827]">
              <img
                src={industry.image}
                alt={industry.imageAlt[typedLocale]}
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="cv-auto bg-[#0f172a] py-16">
        <div className="mx-auto max-w-7xl px-4 md:px-8">
          <h2 className="text-2xl font-semibold text-white md:text-3xl">
            {copy.recommended}
          </h2>
          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {recommended.map((item) => (
              <Link
                key={item.slug}
                href={`/${typedLocale}/attachments/${item.slug}/`}
                className="cq-card group flex flex-col overflow-hidden rounded-xl border border-[rgba(148,163,184,0.14)] bg-[#111827] transition-colors hover:border-[#f59e0b]/50"
              >
                <div className="aspect-[4/3] overflow-hidden bg-[#1a2332]">
                  <img
                    src={item.image}
                    alt={item.imageAlt[typedLocale]}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <span className="font-mono text-xs text-[#f59e0b]">
                    {item.sku} · {item.carrierRange}
                  </span>
                  <h3 className="mt-1 text-lg font-semibold text-white">
                    {item.name[typedLocale]}
                  </h3>
                  <p className="mt-2 text-sm text-[#94a3b8]">{item.summary[typedLocale]}</p>
                  <span className="mt-auto pt-4 text-sm font-semibold text-[#f59e0b]">
                    {copy.specsCta} &rarr;
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </PageShell>
  );
}
