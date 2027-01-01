import type { Metadata } from "next";
import Link from "next/link";
import { setRequestLocale } from "next-intl/server";
import type { Locale } from "@/i18n/routing";
import { buildPageMetadata } from "@/lib/seo";
import PageShell from "@/components/page-shell";
import FaqSection from "@/components/sections/faq-section";
import CTASection from "@/components/sections/cta-section";
import { renderSentence } from "@/lib/internal-links";
import { phaseBLinks } from "@/lib/phase-b-links";

const solutionsCopy: Record<
  Locale,
  {
    seoTitle: string;
    seoDesc: string;
    heading: string;
    intro: string;
    matrixTitle: string;
    headers: [string, string, string, string, string];
    rows: Array<[string, string, string, string, string, string]>;
  }
> = {
  en: {
    seoTitle: "Hydraulic Attachment Selection & Flow Guide | 100Attach",
    seoDesc: "Match carrier weight, auxiliary hydraulic flow (L/min), and coupler standard to TR-30/TR-60 tiltrotators and FM-1500 skid steer forestry mulchers.",
    heading: "Carrier Matching & Hydraulic Selection Guide",
    intro: "Correct flow, operating pressure, and coupler geometry protect your carrier pump and deliver full torque on site. Use the quick matrix below before ordering.",
    matrixTitle: "Blue-Ocean Specialty Line Sizing Matrix",
    headers: ["Model", "Carrier Class", "Required Flow", "Max Pressure", "Coupler / Mount"],
    rows: [
      ["TR-30 Tiltrotator", "1.8 – 4.0 t Excavator", "25 – 55 L/min", "210 – 250 bar", "S30 / S40 / MS03 / Pin-On", "tr-30-mini-excavator-tiltrotator"],
      ["TR-60 Tiltrotator", "4.5 – 8.0 t Excavator", "45 – 90 L/min", "250 bar", "S40 / S45 / S50 / Pin-On", "tr-60-compact-excavator-tiltrotator"],
      ["FM-1500 Mulcher", "High-Flow Skid Steer / CTL", "85 – 150 L/min + Drain", "200 – 250 bar", "Universal SAE Quick-Attach", "fm-1500-skid-steer-forestry-mulcher"],
    ],
  },
  de: {
    seoTitle: "Auswahlhilfe für Tiltrotator & Forstmulcher | 100Attach",
    seoDesc: "Stimmen Sie Baggergewicht, Hydraulik-Ölmenge (l/min) und Wechslersystem präzise auf TR-30/TR-60 Tiltrotatoren und FM-1500 Forstmulcher ab.",
    heading: "Auswahl- & Hydraulikleitfaden für Trägergeräte",
    intro: "Passende Ölmenge, Betriebsdruck und Aufnahmegeometrie schützen Ihre Hydraulikpumpe und sichern volles Drehmoment auf der Baustelle.",
    matrixTitle: "Auslegungsmatrix für Spezialserien",
    headers: ["Modell", "Trägerklasse", "Erforderliche Ölmenge", "Max. Druck", "Aufnahme"],
    rows: [
      ["TR-30 Tiltrotator", "1,8 – 4,0 t Minibagger", "25 – 55 l/min", "210 – 250 bar", "S30 / S40 / MS03 / Bolzen", "tr-30-mini-excavator-tiltrotator"],
      ["TR-60 Tiltrotator", "4,5 – 8,0 t Kompaktbagger", "45 – 90 l/min", "250 bar", "S40 / S45 / S50 / Bolzen", "tr-60-compact-excavator-tiltrotator"],
      ["FM-1500 Forstmulcher", "High-Flow Kompaktlader", "85 – 150 l/min + Lecköl", "200 – 250 bar", "Universelle SAE-Platte", "fm-1500-skid-steer-forestry-mulcher"],
    ],
  },
  fr: {
    seoTitle: "Guide de sélection hydraulique & porteurs | 100Attach",
    seoDesc: "Associez tonnage porteur, débit hydraulique auxiliaire (L/min) et interface d’attache pour tiltrotateurs TR-30/TR-60 et broyeur forestier FM-1500.",
    heading: "Guide de sélection hydraulique et d’attaches",
    intro: "Un débit, une pression et une géométrie d’attache bien dimensionnés protègent la pompe de votre porteur et garantissent un couple optimal sur chantier.",
    matrixTitle: "Matrice de dimensionnement des séries spécialisées",
    headers: ["Modèle", "Porteur", "Débit requis", "Pression max.", "Interface"],
    rows: [
      ["Tiltrotateur TR-30", "Mini-pelle 1,8 – 4,0 t", "25 – 55 L/min", "210 – 250 bar", "S30 / S40 / MS03 / Axes", "tr-30-mini-excavator-tiltrotator"],
      ["Tiltrotateur TR-60", "Midi-pelle 4,5 – 8,0 t", "45 – 90 L/min", "250 bar", "S40 / S45 / S50 / Axes", "tr-60-compact-excavator-tiltrotator"],
      ["Broyeur FM-1500", "Chargeuse haut débit", "85 – 150 L/min + drain", "200 – 250 bar", "Platine universelle SAE", "fm-1500-skid-steer-forestry-mulcher"],
    ],
  },
  es: {
    seoTitle: "Guía de selección hidráulica y enganches | 100Attach",
    seoDesc: "Ajuste peso del portador, caudal hidráulico (L/min) y tipo de enganche para tiltrotators TR-30/TR-60 y trituradora forestal FM-1500.",
    heading: "Guía de selección hidráulica y compatibilidad",
    intro: "El caudal, la presión y la geometría de acople correctos protegen la bomba del portador y aseguran el par nominal en obra.",
    matrixTitle: "Matriz de dimensionamiento de líneas especializadas",
    headers: ["Modelo", "Portador", "Caudal requerido", "Presión máx.", "Enganche"],
    rows: [
      ["Tiltrotator TR-30", "Miniexcavadora 1,8 – 4,0 t", "25 – 55 L/min", "210 – 250 bar", "S30 / S40 / MS03 / Bulones", "tr-30-mini-excavator-tiltrotator"],
      ["Tiltrotator TR-60", "Midiexcavadora 4,5 – 8,0 t", "45 – 90 L/min", "250 bar", "S40 / S45 / S50 / Bulones", "tr-60-compact-excavator-tiltrotator"],
      ["Trituradora FM-1500", "Minicargadora High-Flow", "85 – 150 L/min + drenaje", "200 – 250 bar", "Placa universal SAE", "fm-1500-skid-steer-forestry-mulcher"],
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
  const copy = solutionsCopy[typedLocale] || solutionsCopy.en;

  return buildPageMetadata({
    locale: typedLocale,
    subpath: "/solutions",
    title: copy.seoTitle,
    description: copy.seoDesc,
  });
}

export default async function SolutionsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const typedLocale = locale as Locale;
  setRequestLocale(locale);
  const copy = solutionsCopy[typedLocale] || solutionsCopy.en;

  return (
    <PageShell>
      <section className="border-b border-[rgba(148,163,184,0.12)] bg-[#0a0f1a] py-14 md:py-20">
        <div className="mx-auto max-w-7xl px-4 md:px-8">
          <h1 className="text-3xl font-bold tracking-tight text-white md:text-5xl">
            {copy.heading}
          </h1>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-[#94a3b8]">
            {copy.intro}
          </p>
          <p className="mt-2 max-w-3xl text-base leading-relaxed text-[#94a3b8]">
            {renderSentence(phaseBLinks.solutions.first, typedLocale)}
          </p>
          <p className="mt-2 max-w-3xl text-base leading-relaxed text-[#94a3b8]">
            {renderSentence(phaseBLinks.solutions.second, typedLocale)}
          </p>

          <h2 className="mt-10 text-2xl font-semibold text-white">
            {copy.matrixTitle}
          </h2>
          <div className="mt-5 overflow-x-auto rounded-xl border border-[rgba(148,163,184,0.16)] bg-[#111827]">
            <table className="w-full border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-[rgba(148,163,184,0.14)] bg-[#1a2332]">
                  {copy.headers.map((h) => (
                    <th key={h} className="px-4 py-3 font-semibold text-white">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {copy.rows.map((row) => (
                  <tr
                    key={row[5]}
                    className="border-b border-[rgba(148,163,184,0.08)] last:border-b-0"
                  >
                    <td className="px-4 py-3 font-semibold text-[#f59e0b]">
                      <Link
                        href={`/${typedLocale}/attachments/${row[5]}/`}
                        className="hover:underline"
                      >
                        {row[0]}
                      </Link>
                    </td>
                    <td className="px-4 py-3 text-[#cbd5e1]">{row[1]}</td>
                    <td className="px-4 py-3 font-mono text-white">{row[2]}</td>
                    <td className="px-4 py-3 font-mono text-white">{row[3]}</td>
                    <td className="px-4 py-3 text-[#cbd5e1]">{row[4]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <FaqSection />
      <CTASection />
    </PageShell>
  );
}
