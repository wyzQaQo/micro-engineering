import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { Mail, MessageCircle, Globe } from "lucide-react";
import type { Locale } from "@/i18n/routing";
import { buildPageMetadata } from "@/lib/seo";
import { siteConfig, buildWhatsAppUrl } from "@/lib/site-config";
import PageShell from "@/components/page-shell";
import RfqForm from "@/components/rfq-form";
import { renderSentence } from "@/lib/internal-links";
import { phaseBLinks } from "@/lib/phase-b-links";

const contactCopy: Record<
  Locale,
  {
    seoTitle: string;
    seoDesc: string;
    heading: string;
    intro: string;
    emailCardTitle: string;
    waCardTitle: string;
    exportCardTitle: string;
    exportCardDesc: string;
  }
> = {
  en: {
    seoTitle: "Contact 100Attach | Hydraulic Attachment Sales Desk",
    seoDesc: "Contact 100Attach via sales@100attach.com or WhatsApp +1 (786) 408-2951 for excavator tiltrotator, forestry mulcher, and attachment quotes.",
    heading: "Contact Our Engineering Sales Desk",
    intro: "Reach our technical export specialists directly for pin-dimension checks, hydraulic flow matching, dealer inquiries, and FOB/CIF shipping schedules.",
    emailCardTitle: "Direct Sales Email",
    waCardTitle: "WhatsApp Technical Line",
    exportCardTitle: "Global Export Desk",
    exportCardDesc: "FOB / CIF / DDP export coordination for North America, Europe, and global fleets.",
  },
  de: {
    seoTitle: "Kontakt | 100Attach Vertrieb für Bagger-Anbaugeräte",
    seoDesc: "Kontaktieren Sie 100Attach unter sales@100attach.com oder WhatsApp +1 (786) 408-2951 für Angebote zu Tiltrotatoren und Forstmulchern.",
    heading: "Kontakt zum technischen Vertrieb",
    intro: "Sprechen Sie direkt mit unserem Export-Team für Aufnahmeprüfungen, Hydraulikauslegung, Händleranfragen und FOB/CIF-Lieferzeiten.",
    emailCardTitle: "Direktkontakt E-Mail",
    waCardTitle: "WhatsApp Fachberatung",
    exportCardTitle: "Internationaler Export",
    exportCardDesc: "FOB-, CIF- und DDP-Versandkoordination für Europa, Nordamerika und internationale Flotten.",
  },
  fr: {
    seoTitle: "Contact 100Attach | Bureau technique accessoires",
    seoDesc: "Contactez 100Attach par e-mail à sales@100attach.com ou sur WhatsApp au +1 (786) 408-2951 pour vos devis de tiltrotateurs et broyeurs.",
    heading: "Contacter notre bureau technique",
    intro: "Échangez directement avec nos spécialistes export pour valider vos cotes d’attache, débits hydrauliques et conditions FOB/CIF.",
    emailCardTitle: "E-mail commercial direct",
    waCardTitle: "WhatsApp technique",
    exportCardTitle: "Expédition export",
    exportCardDesc: "Coordination logistique FOB, CIF et DDP vers l’Europe, l’Amérique du Nord et l’international.",
  },
  es: {
    seoTitle: "Contacto 100Attach | Ventas técnicas de implementos",
    seoDesc: "Comuníquese con 100Attach en sales@100attach.com o por WhatsApp al +1 (786) 408-2951 para cotizar tiltrotators y trituradoras forestales.",
    heading: "Contacte con nuestra mesa técnica de ventas",
    intro: "Consulte directamente con nuestros especialistas de exportación sobre medidas de bulones, caudales hidráulicos y envíos FOB/CIF.",
    emailCardTitle: "Correo directo de ventas",
    waCardTitle: "WhatsApp técnico",
    exportCardTitle: "Despacho internacional",
    exportCardDesc: "Logística de exportación FOB, CIF y DDP para Europa, América Latina y Norteamérica.",
  },
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const typedLocale = locale as Locale;
  const copy = contactCopy[typedLocale] || contactCopy.en;

  return buildPageMetadata({
    locale: typedLocale,
    subpath: "/contact",
    title: copy.seoTitle,
    description: copy.seoDesc,
  });
}

export default async function ContactPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const typedLocale = locale as Locale;
  setRequestLocale(locale);
  const copy = contactCopy[typedLocale] || contactCopy.en;

  return (
    <PageShell>
      <section className="bg-[#0a0f1a] py-14 md:py-20">
        <div className="mx-auto max-w-7xl px-4 md:px-8">
          <h1 className="text-3xl font-bold tracking-tight text-white md:text-5xl">
            {copy.heading}
          </h1>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-[#94a3b8]">
            {copy.intro}
          </p>
          <p className="mt-2 max-w-3xl text-base leading-relaxed text-[#94a3b8]">
            {renderSentence(phaseBLinks.contact.first, typedLocale)}
          </p>
          <p className="mt-2 max-w-3xl text-base leading-relaxed text-[#94a3b8]">
            {renderSentence(phaseBLinks.contact.second, typedLocale)}
          </p>

          <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
            <a
              href={`mailto:${siteConfig.email}`}
              className="rounded-xl border border-[rgba(148,163,184,0.16)] bg-[#111827] p-6 transition-colors hover:border-[#f59e0b]/50"
            >
              <Mail className="h-6 w-6 text-[#f59e0b]" aria-hidden="true" />
              <p className="mt-3 text-xs font-semibold uppercase tracking-wider text-[#94a3b8]">
                {copy.emailCardTitle}
              </p>
              <p className="mt-1 text-lg font-semibold text-white">{siteConfig.email}</p>
            </a>

            <a
              href={buildWhatsAppUrl("Hello 100Attach engineering team, I have a technical inquiry.")}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-xl border border-[rgba(16,185,129,0.28)] bg-[#111827] p-6 transition-colors hover:border-[#10b981]"
            >
              <MessageCircle className="h-6 w-6 text-[#10b981]" aria-hidden="true" />
              <p className="mt-3 text-xs font-semibold uppercase tracking-wider text-[#94a3b8]">
                {copy.waCardTitle}
              </p>
              <p className="mt-1 text-lg font-semibold text-white">
                {siteConfig.whatsappDisplay}
              </p>
            </a>

            <div className="rounded-xl border border-[rgba(148,163,184,0.16)] bg-[#111827] p-6">
              <Globe className="h-6 w-6 text-[#f59e0b]" aria-hidden="true" />
              <p className="mt-3 text-xs font-semibold uppercase tracking-wider text-[#94a3b8]">
                {copy.exportCardTitle}
              </p>
              <p className="mt-1 text-sm leading-relaxed text-[#cbd5e1]">
                {copy.exportCardDesc}
              </p>
            </div>
          </div>

          <div className="mt-12">
            <RfqForm />
          </div>
        </div>
      </section>
    </PageShell>
  );
}
