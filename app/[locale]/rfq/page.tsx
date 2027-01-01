import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import type { Locale } from "@/i18n/routing";
import { buildPageMetadata } from "@/lib/seo";
import PageShell from "@/components/page-shell";
import RfqForm from "@/components/rfq-form";
import { renderSentence } from "@/lib/internal-links";
import { phaseBLinks } from "@/lib/phase-b-links";

const rfqMeta: Record<Locale, { title: string; description: string }> = {
  en: {
    title: "Request a Hydraulic Attachment Quote (RFQ) | 100Attach",
    description: "Submit your carrier model, auxiliary flow rating, and coupler type to receive a matched quote for tiltrotators, mulchers, and hydraulic attachments.",
  },
  de: {
    title: "Technisches Angebot anfordern (RFQ) | 100Attach",
    description: "Senden Sie Trägergerät, Ölmenge und Aufnahmetyp für ein abgestimmtes Angebot zu Tiltrotatoren, Forstmulchern und hydraulischen Anbaugeräten.",
  },
  fr: {
    title: "Demande de devis technique (RFQ) | 100Attach",
    description: "Indiquez votre modèle de porteur, débit hydraulique et attache pour recevoir un devis précis de tiltrotateurs, broyeurs forestiers et accessoires.",
  },
  es: {
    title: "Solicitar cotización técnica (RFQ) | 100Attach",
    description: "Envíe modelo de portador, caudal auxiliar y enganche para recibir cotización técnica de tiltrotators, trituradoras forestales e implementos.",
  },
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const typedLocale = locale as Locale;
  const meta = rfqMeta[typedLocale] || rfqMeta.en;

  return buildPageMetadata({
    locale: typedLocale,
    subpath: "/rfq",
    title: meta.title,
    description: meta.description,
  });
}

export default async function RfqPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ product?: string }>;
}) {
  const { locale } = await params;
  const { product } = await searchParams;
  setRequestLocale(locale);
  const typedLocale = locale as Locale;

  return (
    <PageShell>
      <section className="bg-[#0a0f1a] py-14 md:py-20">
        <div className="mx-auto max-w-4xl px-4 md:px-8">
          <p className="mb-3 max-w-3xl text-base leading-relaxed text-[#cbd5e1]">
            {renderSentence(phaseBLinks.rfq.first, typedLocale)}
          </p>
          <p className="mb-8 max-w-3xl text-base leading-relaxed text-[#94a3b8]">
            {renderSentence(phaseBLinks.rfq.second, typedLocale)}
          </p>
          <RfqForm defaultProductSlug={product} />
        </div>
      </section>
    </PageShell>
  );
}
