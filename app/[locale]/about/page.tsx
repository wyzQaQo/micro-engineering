import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import type { Locale } from "@/i18n/routing";
import { buildPageMetadata } from "@/lib/seo";
import PageShell from "@/components/page-shell";
import FactorySection from "@/components/sections/factory-section";
import CertificatesSection from "@/components/sections/certificates-section";
import CTASection from "@/components/sections/cta-section";
import { renderSentence } from "@/lib/internal-links";
import { phaseBLinks } from "@/lib/phase-b-links";

const aboutCopy: Record<Locale, { seoTitle: string; seoDesc: string; heading: string; intro: string }> = {
  en: {
    seoTitle: "Manufacturing Quality & Hydraulic Testing | 100Attach",
    seoDesc: "Explore how 100Attach machines S30/S40/S45 pin interfaces, balances forestry mulcher rotors, and bench-tests every hydraulic attachment before export.",
    heading: "Manufacturing Quality & Pre-Shipment Verification",
    intro: "We focus on measurable mechanical tolerances, wear-resistant steel fabrication, and recorded hydraulic bench testing rather than inflated marketing claims.",
  },
  de: {
    seoTitle: "Fertigungsqualität & Hydraulikprüfung | 100Attach",
    seoDesc: "Erfahren Sie, wie 100Attach S30/S40/S45-Aufnahmen CNC-bearbeitet, Mulchrotoren auswuchtet und jedes Anbaugerät vor dem Export prüft.",
    heading: "Fertigungsqualität & Prüfstand-Abnahme",
    intro: "Wir konzentrieren uns auf messbare Maßhaltigkeit, verschleißfeste Stahlkonstruktion und protokollierte Hydraulikprüfungen statt unbelegter Werbeaussagen.",
  },
  fr: {
    seoTitle: "Qualité de fabrication & essais hydrauliques | 100Attach",
    seoDesc: "Découvrez comment 100Attach usine les interfaces S30/S40/S45, équilibre les rotors forestiers et teste chaque accessoire hydraulique avant export.",
    heading: "Qualité de fabrication et contrôle avant expédition",
    intro: "Nous privilégions les tolérances mécaniques mesurables, les aciers anti-abrasion et les essais sur banc hydraulique documentés.",
  },
  es: {
    seoTitle: "Calidad de fabricación y pruebas hidráulicas | 100Attach",
    seoDesc: "Conozca cómo 100Attach mecaniza enganches S30/S40/S45, balancea rotores forestales y prueba cada implemento hidráulico antes de exportar.",
    heading: "Calidad de fabricación y verificación previa al embarque",
    intro: "Nos enfocamos en tolerancias mecánicas verificables, fabricación en acero antidesgaste y pruebas documentadas en banco hidráulico.",
  },
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const typedLocale = locale as Locale;
  const copy = aboutCopy[typedLocale] || aboutCopy.en;

  return buildPageMetadata({
    locale: typedLocale,
    subpath: "/about",
    title: copy.seoTitle,
    description: copy.seoDesc,
  });
}

export default async function AboutPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const typedLocale = locale as Locale;
  setRequestLocale(locale);
  const copy = aboutCopy[typedLocale] || aboutCopy.en;

  return (
    <PageShell>
      <section className="border-b border-[rgba(148,163,184,0.12)] bg-[#0a0f1a] py-14 md:py-16">
        <div className="mx-auto max-w-7xl px-4 md:px-8">
          <h1 className="text-3xl font-bold tracking-tight text-white md:text-5xl">
            {copy.heading}
          </h1>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-[#94a3b8]">
            {copy.intro}
          </p>
          <p className="mt-2 max-w-3xl text-base leading-relaxed text-[#94a3b8]">
            {renderSentence(phaseBLinks.about.first, typedLocale)}
          </p>
          <p className="mt-2 max-w-3xl text-base leading-relaxed text-[#94a3b8]">
            {renderSentence(phaseBLinks.about.second, typedLocale)}
          </p>
        </div>
      </section>
      <FactorySection />
      <CertificatesSection />
      <CTASection />
    </PageShell>
  );
}
