import type { Metadata } from "next";
import Link from "next/link";
import { setRequestLocale } from "next-intl/server";
import type { Locale } from "@/i18n/routing";
import { buildPageMetadata } from "@/lib/seo";
import PageShell from "@/components/page-shell";
import FeaturedBlueOceanSection from "@/components/sections/featured-blue-ocean-section";
import CategoriesSection from "@/components/sections/categories-section";
import CTASection from "@/components/sections/cta-section";
import { renderSentence } from "@/lib/internal-links";
import { phaseBLinks } from "@/lib/phase-b-links";

const catalogMeta: Record<Locale, { title: string; description: string; heading: string; intro: string; introLink: string }> = {
  en: {
    title: "Hydraulic Attachments Catalog (1.8-12t) | 100Attach",
    description: "Browse hydraulic tiltrotators, skid steer forestry mulchers, breakers, earth augers, grapples, trenchers & couplers with full carrier specs.",
    heading: "Hydraulic Attachments Catalog",
    intro: "Compare operating tonnage, auxiliary oil flow, and quick-coupler compatibility across our 11 core and specialty hydraulic attachment lines.",
    introLink: "TR-30 Mini Excavator Hydraulic Tiltrotator",
  },
  de: {
    title: "Hydraulik-Anbaugeräte Katalog (1,8–12 t) | 100Attach",
    description: "Entdecken Sie Hydraulik-Tiltrotatoren, Kompaktlader-Forstmulcher, Hydraulikhämmer, Erdbohrer, Greifer und Schnellwechsler mit technischen Daten.",
    heading: "Katalog für hydraulische Anbaugeräte",
    introLink: "TR-30 Minibagger-Hydraulikschwenkvorrichtung",
    intro: "Vergleichen Sie Einsatzgewicht, Zusatzhydraulik-Ölmenge und Wechsler-Kompatibilität über alle 11 Serien hinweg.",
  },
  fr: {
    title: "Catalogue d’accessoires hydrauliques | 100Attach",
    description: "Consultez nos tiltrotateurs hydrauliques, broyeurs forestiers, BRH, tarières, grappins et attaches rapides avec fiches techniques complètes.",
    heading: "Catalogue d’accessoires hydrauliques",
    introLink: "Tiltrotateur hydraulique TR-30",
    intro: "Comparez le tonnage porteur, le débit auxiliaire requis et les interfaces d’attache sur nos 11 séries d’équipements.",
  },
  es: {
    title: "Catálogo de implementos hidráulicos | 100Attach",
    description: "Explore tiltrotators hidráulicos, trituradoras forestales, martillos, ahoyadores, pinzas, zanjadoras y enganches rápidos con fichas técnicas.",
    heading: "Catálogo de implementos hidráulicos",
    introLink: "Tiltrotador hidráulico TR-30",
    intro: "Compare tonelaje del portador, caudal hidráulico auxiliar y compatibilidad de enganches en nuestras 11 líneas de implementos.",
  },
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const typedLocale = locale as Locale;
  const meta = catalogMeta[typedLocale] || catalogMeta.en;

  return buildPageMetadata({
    locale: typedLocale,
    subpath: "/attachments",
    title: meta.title,
    description: meta.description,
  });
}

export default async function AttachmentsCatalogPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const typedLocale = locale as Locale;
  setRequestLocale(locale);
  const meta = catalogMeta[typedLocale] || catalogMeta.en;

  return (
    <PageShell>
      <section className="border-b border-[rgba(148,163,184,0.12)] bg-[#0a0f1a] py-14 md:py-16">
        <div className="mx-auto max-w-7xl px-4 md:px-8">
          <h1 className="text-3xl font-bold tracking-tight text-white md:text-5xl">
            {meta.heading}
          </h1>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-[#94a3b8]">
            {meta.intro}{" "}
            <Link href={`/${typedLocale}/attachments/tr-30-mini-excavator-tiltrotator/`} className="text-[#f59e0b] hover:underline">
              {meta.introLink}
            </Link>
          </p>
          <p className="mt-2 max-w-3xl text-base leading-relaxed text-[#94a3b8]">
            {renderSentence(phaseBLinks.attachments.second, typedLocale)}
          </p>
        </div>
      </section>
      <FeaturedBlueOceanSection />
      <CategoriesSection showAllByDefault />
      <CTASection />
    </PageShell>
  );
}
