import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import type { Locale } from "@/i18n/routing";
import { buildPageMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/site-config";
import PageShell from "@/components/page-shell";
import { renderSentence } from "@/lib/internal-links";
import { phaseBLinks } from "@/lib/phase-b-links";

const termsCopy: Record<Locale, { title: string; desc: string; heading: string; paragraphs: string[] }> = {
  en: {
    title: "Terms of Service | 100Attach",
    desc: "Commercial and technical specification terms governing B2B quotation requests and website use on 100attach.com.",
    heading: "Terms of Service",
    paragraphs: [
      `Technical parameters published on ${siteConfig.domain} are reference specifications for hydraulic attachment selection. Final binding dimensions, flow tolerances, and warranty terms are confirmed on the signed proforma invoice and engineering drawing approval sheet.`,
      "Buyers are responsible for verifying carrier lifting capacity, auxiliary pressure relief settings, and applicable operator cab guarding (such as forestry polycarbonate glazing) before operating high-energy attachments.",
      `For commercial terms or warranty documentation, contact ${siteConfig.email}.`,
    ],
  },
  de: {
    title: "Nutzungsbedingungen | 100Attach",
    desc: "Technische und geschäftliche Hinweise für B2B-Anfragen und die Nutzung von 100attach.com.",
    heading: "Nutzungsbedingungen",
    paragraphs: [
      `Die auf ${siteConfig.domain} veröffentlichten technischen Daten dienen als Auslegungsorientierung. Verbindliche Abmessungen, Hydraulikwerte und Gewährleistungsbedingungen werden in der Auftragsbestätigung und dem freigegebenen Maßblatt festgelegt.`,
      "Betreiber sind dafür verantwortlich, Traglast, Druckbegrenzung und erforderliche Kabinenschutzausrüstung (z. B. Forstschutzverglasung) des Trägergeräts vor dem Einsatz zu prüfen.",
      `Für Fragen zu Liefer- und Garantiebedingungen wenden Sie sich bitte an ${siteConfig.email}.`,
    ],
  },
  fr: {
    title: "Conditions d’utilisation | 100Attach",
    desc: "Conditions techniques et commerciales applicables aux demandes de devis B2B sur 100attach.com.",
    heading: "Conditions d’utilisation",
    paragraphs: [
      `Les paramètres techniques publiés sur ${siteConfig.domain} constituent des données de référence pour la sélection des accessoires. Les cotes définitives, tolérances hydrauliques et conditions de garantie sont confirmées sur la facture proforma et le plan validé.`,
      "Il appartient à l’exploitant de vérifier la capacité de levage du porteur, le réglage des limiteurs de pression et la protection cabine requise avant mise en service.",
      `Pour toute question commerciale, écrivez à ${siteConfig.email}.`,
    ],
  },
  es: {
    title: "Términos de servicio | 100Attach",
    desc: "Condiciones técnicas y comerciales aplicables a las solicitudes de cotización B2B en 100attach.com.",
    heading: "Términos de servicio",
    paragraphs: [
      `Los parámetros publicados en ${siteConfig.domain} son especificaciones de referencia para selección. Las dimensiones definitivas, tolerancias hidráulicas y condiciones de garantía se confirman en la factura proforma y el plano aprobado.`,
      "El operador es responsable de verificar la capacidad de carga del portador, las válvulas de alivio y la protección de cabina correspondiente antes de operar el implemento.",
      `Para consultas sobre condiciones comerciales, escriba a ${siteConfig.email}.`,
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
  const copy = termsCopy[typedLocale] || termsCopy.en;

  return buildPageMetadata({
    locale: typedLocale,
    subpath: "/terms-of-service",
    title: copy.title,
    description: copy.desc,
  });
}

export default async function TermsOfServicePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const typedLocale = locale as Locale;
  setRequestLocale(locale);
  const copy = termsCopy[typedLocale] || termsCopy.en;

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
                    {renderSentence(phaseBLinks["terms-of-service"].first!, typedLocale)}
                  </>
                ) : null}
                {index === 1 ? (
                  <>
                    {" "}
                    {renderSentence(phaseBLinks["terms-of-service"].second, typedLocale)}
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
