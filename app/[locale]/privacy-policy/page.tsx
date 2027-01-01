import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import type { Locale } from "@/i18n/routing";
import { buildPageMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/site-config";
import PageShell from "@/components/page-shell";
import { renderSentence } from "@/lib/internal-links";
import { phaseBLinks } from "@/lib/phase-b-links";

const privacyCopy: Record<Locale, { title: string; desc: string; heading: string; paragraphs: string[] }> = {
  en: {
    title: "Privacy Policy | 100Attach",
    desc: "How 100Attach handles B2B inquiry information submitted via email or WhatsApp for hydraulic attachment quotations.",
    heading: "Privacy Policy",
    paragraphs: [
      `100Attach (${siteConfig.domain}) collects only the business contact and carrier specification details you voluntarily share when requesting a technical quotation via ${siteConfig.email} or WhatsApp (${siteConfig.whatsappDisplay}).`,
      "Information you provide is used strictly to verify machine compatibility, prepare FOB/CIF quotations, and coordinate order documentation. We do not sell or rent buyer data to third parties.",
      `To request deletion or correction of prior inquiry records, email ${siteConfig.email}.`,
    ],
  },
  de: {
    title: "Datenschutzerklärung | 100Attach",
    desc: "Informationen zum Umgang mit geschäftlichen Anfragedaten für Angebote zu hydraulischen Anbaugeräten bei 100Attach.",
    heading: "Datenschutzerklärung",
    paragraphs: [
      `100Attach (${siteConfig.domain}) verarbeitet ausschließlich die geschäftlichen Kontakt- und Maschinendaten, die Sie uns freiwillig per E-Mail an ${siteConfig.email} oder über WhatsApp (${siteConfig.whatsappDisplay}) zur Angebotserstellung übermitteln.`,
      "Ihre Angaben werden ausschließlich zur Kompatibilitätsprüfung, zur Erstellung von FOB/CIF-Angeboten und zur Auftragsabwicklung verwendet. Eine Weitergabe zu Werbezwecken an Dritte findet nicht statt.",
      `Für Auskunfts- oder Löschungsanfragen wenden Sie sich bitte an ${siteConfig.email}.`,
    ],
  },
  fr: {
    title: "Politique de confidentialité | 100Attach",
    desc: "Traitement des coordonnées professionnelles transmises à 100Attach pour l’établissement de devis d’accessoires hydrauliques.",
    heading: "Politique de confidentialité",
    paragraphs: [
      `100Attach (${siteConfig.domain}) collecte uniquement les coordonnées professionnelles et données techniques que vous transmettez volontairement via ${siteConfig.email} ou WhatsApp (${siteConfig.whatsappDisplay}).`,
      "Ces informations servent exclusivement à valider la compatibilité de vos porteurs, préparer nos devis FOB/CIF et assurer le suivi documentaire export. Aucune donnée n’est vendue à des tiers.",
      `Pour toute demande d’accès ou de suppression, contactez ${siteConfig.email}.`,
    ],
  },
  es: {
    title: "Política de privacidad | 100Attach",
    desc: "Tratamiento de los datos comerciales compartidos con 100Attach al solicitar cotizaciones de implementos hidráulicos.",
    heading: "Política de privacidad",
    paragraphs: [
      `100Attach (${siteConfig.domain}) recopila únicamente los datos comerciales y especificaciones de maquinaria que usted envía voluntariamente mediante ${siteConfig.email} o WhatsApp (${siteConfig.whatsappDisplay}).`,
      "Esta información se utiliza exclusivamente para confirmar compatibilidad técnica, emitir cotizaciones FOB/CIF y coordinar documentación de exportación. No vendemos datos a terceros.",
      `Para solicitar la corrección o eliminación de registros previos, escriba a ${siteConfig.email}.`,
    ],
  },
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const typedLocale = locale as Locale;
  const copy = privacyCopy[typedLocale] || privacyCopy.en;

  return buildPageMetadata({
    locale: typedLocale,
    subpath: "/privacy-policy",
    title: copy.title,
    description: copy.desc,
  });
}

export default async function PrivacyPolicyPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const typedLocale = locale as Locale;
  setRequestLocale(locale);
  const copy = privacyCopy[typedLocale] || privacyCopy.en;

  return (
    <PageShell>
      <section className="bg-[#0a0f1a] py-16 md:py-20">
        <div className="mx-auto max-w-3xl px-4 md:px-8">
          <h1 className="text-3xl font-bold text-white md:text-4xl">{copy.heading}</h1>
          <div className="mt-6 space-y-4 text-base leading-relaxed text-[#cbd5e1]">
            {copy.paragraphs.map((p, index) => (
              <p key={p}>
                {p}
                {index === 0 ? (
                  <>
                    {" "}
                    {renderSentence(phaseBLinks["privacy-policy"].first!, typedLocale)}
                  </>
                ) : null}
                {index === 1 ? (
                  <>
                    {" "}
                    {renderSentence(phaseBLinks["privacy-policy"].second, typedLocale)}
                  </>
                ) : null}
              </p>
            ))}
          </div>
        </div>
      </section>
    </PageShell>
  );
}
