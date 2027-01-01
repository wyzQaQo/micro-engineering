import type { Locale } from "@/i18n/routing";

export type AttachmentCategory =
  | "tiltrotators"
  | "forestry-mulchers"
  | "breakers"
  | "augers"
  | "grapples"
  | "cutters"
  | "trenchers"
  | "couplers"
  | "rippers"
  | "compactors";

export interface LocalizedText {
  en: string;
  de: string;
  fr: string;
  es: string;
}

export interface AttachmentSpecRow {
  label: LocalizedText;
  value: string;
}

export interface AttachmentProduct {
  slug: string;
  sku: string;
  category: AttachmentCategory;
  categoryMessageKey: string;
  featuredBlueOcean: boolean;
  image: string;
  imageAlt: LocalizedText;
  carrierRange: string;
  hydraulicFlow: string;
  maxPressure: string;
  weight: string;
  name: LocalizedText;
  shortTitle: LocalizedText;
  seoTitle: LocalizedText;
  seoDescription: LocalizedText;
  summary: LocalizedText;
  specs: AttachmentSpecRow[];
  features: Record<Locale, string[]>;
  applications: Record<Locale, string[]>;
  selectionChecklist: Record<Locale, string[]>;
  internalLinks: {
    first: Array<{ slug: string; anchor: Record<Locale, string> }>;
    second: Array<{ slug: string; anchor: Record<Locale, string> }>;
  };
}

/**
 * 全站核心与蓝海扩品液压属具产品库
 * NOTE: 包含 3 个 0/20 蓝海高意图 SKU（TR-30、TR-60 液压旋转倾斜器与 FM-1500 滑移林业粉碎机）
 *       以及 8 个原有核心属具系列（完整保留原路由 slug 兼容性）。
 */
export const attachmentsCatalog: AttachmentProduct[] = [
  {
    slug: "tr-30-mini-excavator-tiltrotator",
    sku: "TR-30",
    category: "tiltrotators",
    categoryMessageKey: "tiltrotators",
    featuredBlueOcean: true,
    image: "/images/tiltrotator-tr30.jpg",
    imageAlt: {
      en: "TR-30 hydraulic tiltrotator attachment for 1.8 to 4 ton mini excavators with 360 degree rotation",
      de: "TR-30 Hydraulik-Tiltrotator für 1,8- bis 4-Tonnen-Minibagger mit 360-Grad-Drehung",
      fr: "Tiltrotateur hydraulique TR-30 pour mini-pelles de 1,8 à 4 tonnes avec rotation à 360 degrés",
      es: "Tiltrotator hidráulico TR-30 para miniexcavadoras de 1,8 a 4 toneladas con rotación continua de 360 grados",
    },
    carrierRange: "1.8–4.0 t",
    hydraulicFlow: "25–55 L/min",
    maxPressure: "250 bar",
    weight: "125 kg",
    name: {
      en: "TR-30 Mini Excavator Hydraulic Tiltrotator (1.8–4.0 t)",
      de: "TR-30 Minibagger Hydraulik-Tiltrotator (1,8–4,0 t)",
      fr: "Tiltrotateur hydraulique TR-30 pour mini-pelle (1,8–4,0 t)",
      es: "Tiltrotator hidráulico TR-30 para miniexcavadora (1,8–4,0 t)",
    },
    shortTitle: {
      en: "TR-30 Tiltrotator (1.8–4t)",
      de: "TR-30 Tiltrotator (1,8–4 t)",
      fr: "Tiltrotateur TR-30 (1,8–4 t)",
      es: "Tiltrotator TR-30 (1,8–4 t)",
    },
    seoTitle: {
      en: "TR-30 Mini Excavator Tiltrotator (1.8-4t) | 100Attach",
      de: "TR-30 Minibagger Hydraulik-Tiltrotator 1,8-4 t | 100Attach",
      fr: "Tiltrotateur hydraulique TR-30 1,8-4 t | 100Attach",
      es: "Tiltrotator hidráulico TR-30 (1,8-4 t) | 100Attach",
    },
    seoDescription: {
      en: "TR-30 hydraulic tiltrotator for 1.8-4t mini excavators. 360-deg rotation, +/-40-deg tilt, S30/S40 or pin-on mounts, 25-55 L/min flow. Request a quote.",
      de: "TR-30 Hydraulik-Tiltrotator für 1,8–4-t-Minibagger: 360°-Drehung, ±40°-Schwenken, S30/S40-Aufnahme, 25–55 l/min. Fordern Sie ein Angebot an.",
      fr: "Tiltrotateur hydraulique TR-30 pour mini-pelles 1,8–4 t : rotation 360°, inclinaison ±40°, attache S30/S40, débit 25–55 L/min. Demandez un devis.",
      es: "Tiltrotator hidráulico TR-30 para miniexcavadoras de 1,8–4 t: giro 360°, inclinación ±40°, acople S30/S40 y 25–55 L/min. Solicite cotización.",
    },
    summary: {
      en: "Compact wrist-action hydraulic tiltrotator giving 1.8–4.0 t mini excavators endless 360° rotation and ±40° tilt for urban utility trenching, slope grading, and confined-space work.",
      de: "Kompakter Hydraulik-Tiltrotator für 1,8–4,0-t-Minibagger mit 360°-Endlosdrehung und ±40°-Schwenkbereich für Leitungsbau, Böschungsprofilierung und beengte Baustellen.",
      fr: "Tiltrotateur compact offrant aux mini-pelles de 1,8 à 4,0 t une rotation continue à 360° et une inclinaison de ±40° pour les tranchées urbaines et le nivellement de précision.",
      es: "Tiltrotator compacto que aporta rotación continua de 360° e inclinación de ±40° a miniexcavadoras de 1,8 a 4,0 t en zanjas urbanas y perfilado de precisión.",
    },
    specs: [
      { label: { en: "Carrier Weight Class", de: "Trägergeräte-Klasse", fr: "Tonnage porteur", es: "Peso del portador" }, value: "1.8 – 4.0 t" },
      { label: { en: "Continuous Rotation", de: "Endlosdrehung", fr: "Rotation continue", es: "Rotación continua" }, value: "360° (worm gear drive)" },
      { label: { en: "Tilt Angle", de: "Schwenkwinkel", fr: "Angle d’inclinaison", es: "Ángulo de inclinación" }, value: "±40°" },
      { label: { en: "Operating Oil Flow", de: "Erforderliche Ölmenge", fr: "Débit hydraulique requis", es: "Caudal hidráulico" }, value: "25 – 55 L/min" },
      { label: { en: "Max Working Pressure", de: "Max. Betriebsdruck", fr: "Pression de service max.", es: "Presión máxima de trabajo" }, value: "210 – 250 bar" },
      { label: { en: "Max Breakout Torque", de: "Max. Losbrechmoment", fr: "Couple d’arrachement max.", es: "Par máximo de arranque" }, value: "16 kNm" },
      { label: { en: "Coupler Interfaces", de: "Aufnahmesysteme", fr: "Interfaces d’attache", es: "Sistemas de enganche" }, value: "S30 / S40 / Direct Pin-On / MS03" },
      { label: { en: "Operating Weight", de: "Eigengewicht", fr: "Poids en ordre de marche", es: "Peso operativo" }, value: "115 – 135 kg (config dependent)" },
    ],
    features: {
      en: [
        "Cast alloy-steel worm housing with sealed oil-bath lubrication for low maintenance intervals.",
        "Dual-acting load-holding check valves prevent bucket drift during angled grading passes.",
        "Compatible with 2-hose proportional electro-hydraulic kits or direct 4-hose twin auxiliary circuits.",
        "Optional bolt-on hydraulic grapple cassette module for handling curbs, pipes, and brush.",
      ],
      de: [
        "Geschlossenes Schneckengetriebe-Gehäuse aus vergütetem Stahlguss mit Ölbad-Schmierung.",
        "Sperr- und Lasthalteventile verhindern das Absinken des Löffels beim präzisen Planieren.",
        "Auslegbar für 2-Schlauch-Proportionalsteuerung oder direkte 4-Schlauch-Zusatzhydraulik.",
        "Optionales hydraulisches Greifermodul zum Versetzen von Bordsteinen, Rohren und Schnittgut.",
      ],
      fr: [
        "Carter en acier moulé à vis sans fin lubrifié en bain d’huile pour espacer la maintenance.",
        "Clapets anti-retour pilotés maintenant l’angle de travail lors des passes de nivellement.",
        "Compatible kit proportionnel 2 flexibles ou alimentation directe 4 flexibles double ligne.",
        "Module pince hydraulique démontable en option pour la pose de bordures et conduites.",
      ],
      es: [
        "Carcasa fundida con tornillo sinfín lubricado en baño de aceite para reducir mantenimiento.",
        "Válvulas de retención de carga que evitan la deriva del cazo en perfilado inclinado.",
        "Configurable para kit proporcional de 2 mangueras o 4 mangueras en circuito auxiliar doble.",
        "Módulo opcional de pinza hidráulica atornillable para bordillos, tuberías y troncos.",
      ],
    },
    applications: {
      en: [
        "Fiber-optic and utility trenching around buried cables without repositioning the excavator.",
        "Slope shaping, roadside ditch profiling, and backfilling behind retaining walls.",
        "Urban landscaping, paver base preparation, and narrow-access foundation work.",
      ],
      de: [
        "Glasfaser- und Leitungsbau rund um bestehende Kabel ohne ständiges Umsetzen des Baggers.",
        "Böschungsprofilierung, Grabenräumung und präzises Hinterfüllen an Stützwänden.",
        "Garten- und Landschaftsbau sowie Pflasterplanum auf engstem Raum.",
      ],
      fr: [
        "Tranchées fibre optique et réseaux enterrés sans déplacer continuellement la mini-pelle.",
        "Talutage, curage de fossés et remblaiement soigné derrière murs de soutènement.",
        "Aménagement urbain, réglage de fonds de forme et chantiers à accès restreint.",
      ],
      es: [
        "Zanjas de fibra óptica y servicios urbanos evitando recolocar continuamente la máquina.",
        "Perfilado de taludes, cunetas y rellenos junto a muros de contención.",
        "Paisajismo urbano, preparación de bases de adoquín y obras en espacios reducidos.",
      ],
    },
    selectionChecklist: {
      en: [
        "Confirm carrier operating weight (1.8–4.0 t) and existing quick-hitch geometry (S30/S40/MS03/pin-on).",
        "Verify auxiliary hydraulic flow (L/min) and maximum relief valve pressure (bar).",
        "Specify whether the excavator has one or two auxiliary lines and whether cab joysticks have proportional rollers.",
      ],
      de: [
        "Prüfen Sie Einsatzgewicht (1,8–4,0 t) sowie obere und untere Aufnahme (S30/S40/MS03/Direktaufnahme).",
        "Gleichen Sie Zusatzhydraulik-Ölmenge (l/min) und maximalen Arbeitsdruck (bar) ab.",
        "Klären Sie, ob ein oder zwei Zusatzkreise sowie Proportional-Rollen am Joystick vorhanden sind.",
      ],
      fr: [
        "Vérifiez le poids du porteur (1,8–4,0 t) et le standard d’attache haut/bas (S30/S40/MS03/axes).",
        "Confirmez le débit auxiliaire disponible (L/min) et le tarage de pression (bar).",
        "Indiquez si votre pelle dispose d’une ou deux lignes auxiliaires et de molettes proportionnelles.",
      ],
      es: [
        "Confirme el peso operativo (1,8–4,0 t) y el acople superior/inferior (S30/S40/MS03/bulones).",
        "Verifique el caudal auxiliar disponible (L/min) y la presión máxima de alivio (bar).",
        "Indique si la excavadora cuenta con una o dos líneas auxiliares y mandos proporcionales.",
      ],
    },
    internalLinks: {
      first: [{ slug: "tr-60-compact-excavator-tiltrotator", anchor: { en: "TR-60 Compact Excavator Hydraulic Tiltrotator (4.5–8.0 t)", de: "TR-60 Kompaktbagger-Hydraulikschwenkvorrichtung (4,5–8,0 t)", fr: "Tiltrotateur hydraulique TR-60 pour pelles compactes (4,5–8,0 t)", es: "Tiltrotador hidráulico TR-60 para excavadoras compactas (4,5–8,0 t)" } }],
      second: [{ slug: "hydraulic-breaker", anchor: { en: "Hydraulic Breaker MB-450", de: "Hydraulikhammer MB-450", fr: "Marteau hydraulique MB-450", es: "Martillo hidráulico MB-450" } }]
    }
  },
  {
    slug: "tr-60-compact-excavator-tiltrotator",
    sku: "TR-60",
    category: "tiltrotators",
    categoryMessageKey: "tiltrotators",
    featuredBlueOcean: true,
    image: "/images/tiltrotator-tr60.jpg",
    imageAlt: {
      en: "TR-60 hydraulic tiltrotator with twin tilt cylinders and S40 S45 quick coupler for 4.5 to 8 ton excavators",
      de: "TR-60 Hydraulik-Tiltrotator mit Doppel-Schwenkzylindern und S40/S45-Schnellwechsler für 4,5- bis 8-Tonnen-Bagger",
      fr: "Tiltrotateur hydraulique TR-60 à double vérin d'inclinaison et attache S40 S45 pour pelles de 4,5 à 8 tonnes",
      es: "Tiltrotator hidráulico TR-60 con doble cilindro de inclinación y enganche S40 S45 para excavadoras de 4,5 a 8 toneladas",
    },
    carrierRange: "4.5–8.0 t",
    hydraulicFlow: "45–90 L/min",
    maxPressure: "250 bar",
    weight: "245 kg",
    name: {
      en: "TR-60 Compact Excavator Hydraulic Tiltrotator (4.5–8.0 t)",
      de: "TR-60 Kompaktbagger Hydraulik-Tiltrotator (4,5–8,0 t)",
      fr: "Tiltrotateur hydraulique TR-60 pour midi-pelle (4,5–8,0 t)",
      es: "Tiltrotator hidráulico TR-60 para midiexcavadora (4,5–8,0 t)",
    },
    shortTitle: {
      en: "TR-60 Tiltrotator (4.5–8t)",
      de: "TR-60 Tiltrotator (4,5–8 t)",
      fr: "Tiltrotateur TR-60 (4,5–8 t)",
      es: "Tiltrotator TR-60 (4,5–8 t)",
    },
    seoTitle: {
      en: "TR-60 Hydraulic Tiltrotator (4.5-8t) | 100Attach",
      de: "TR-60 Hydraulik-Tiltrotator für 4,5–8-t-Bagger | 100Attach",
      fr: "Tiltrotateur hydraulique TR-60 (4,5–8 t) | 100Attach",
      es: "Tiltrotator hidráulico TR-60 (4,5–8 t) | 100Attach",
    },
    seoDescription: {
      en: "Heavy-duty TR-60 tiltrotator for 4.5-8t excavators. Twin hydraulic tilt cylinders, 360-deg rotation, S40/S45 quick hitch, 38 kNm torque. Get a quote.",
      de: "TR-60 Hydraulik-Tiltrotator für 4,5–8-t-Bagger mit Doppel-Schwenkzylindern, S40/S45-Wechsler und 38 kNm Drehmoment. Jetzt Angebot anfordern.",
      fr: "Tiltrotateur TR-60 pour pelles 4,5–8 t : double vérin d’inclinaison, attache S40/S45, rotation 360° et couple 38 kNm. Demandez un devis.",
      es: "Tiltrotator hidráulico TR-60 para excavadoras de 4,5–8 t con doble cilindro, acople S40/S45 y par de 38 kNm. Solicite cotización técnica.",
    },
    summary: {
      en: "Heavy-duty twin-cylinder tiltrotator built for 4.5–8.0 t compact and midi excavators, featuring high-flow central swivel pass-through for running grapples, plates, or augers underneath.",
      de: "Robuster Doppelzylinder-Tiltrotator für 4,5–8,0-t-Kompakt- und Midibagger mit Hochdurchfluss-Drehdurchführung für hydraulische Anbaugeräte unter dem Wechsler.",
      fr: "Tiltrotateur robuste à double vérin pour pelles de 4,5 à 8,0 t, équipé d’un joint tournant haut débit permettant d’alimenter grappins, tarières ou plaques vibrantes.",
      es: "Tiltrotator reforzado de doble cilindro para excavadoras de 4,5 a 8,0 t, con junta giratoria de alto caudal para operar pinzas, ahoyadores o compactadores.",
    },
    specs: [
      { label: { en: "Carrier Weight Class", de: "Trägergeräte-Klasse", fr: "Tonnage porteur", es: "Peso del portador" }, value: "4.5 – 8.0 t" },
      { label: { en: "Continuous Rotation", de: "Endlosdrehung", fr: "Rotation continue", es: "Rotación continua" }, value: "360° continuous" },
      { label: { en: "Tilt Mechanism", de: "Schwenkantrieb", fr: "Mécanisme d’inclinaison", es: "Mecanismo de inclinación" }, value: "±40° twin hydraulic cylinders" },
      { label: { en: "Operating Oil Flow", de: "Erforderliche Ölmenge", fr: "Débit hydraulique requis", es: "Caudal hidráulico" }, value: "45 – 90 L/min" },
      { label: { en: "Max Working Pressure", de: "Max. Betriebsdruck", fr: "Pression de service max.", es: "Presión máxima de trabajo" }, value: "250 bar" },
      { label: { en: "Max Breakout Torque", de: "Max. Losbrechmoment", fr: "Couple d’arrachement max.", es: "Par máximo de arranque" }, value: "38 kNm" },
      { label: { en: "High-Flow Aux Pass-Through", de: "Zusatzkreis-Durchführung", fr: "Passage auxiliaire haut débit", es: "Paso auxiliar de alto caudal" }, value: "Up to 70 L/min @ 210 bar" },
      { label: { en: "Coupler Interfaces", de: "Aufnahmesysteme", fr: "Interfaces d’attache", es: "Sistemas de enganche" }, value: "S40 / S45 / S50 / Direct Pin-On" },
      { label: { en: "Operating Weight", de: "Eigengewicht", fr: "Poids en ordre de marche", es: "Peso operativo" }, value: "230 – 265 kg" },
    ],
    features: {
      en: [
        "Twin protected tilt cylinders deliver symmetric holding force on grading buckets and pallet forks.",
        "Integrated high-flow central swivel feeds hydraulic sorting grapples, augers, and plate compactors below the coupler.",
        "Dual-lock safety hydraulic quick hitch on the lower interface with mechanical backup locking spring.",
        "Centralized grease manifold simplifies daily lubrication of worm gear and cylinder pivot pins.",
      ],
      de: [
        "Zwei geschützte Schwenkzylinder liefern symmetrische Haltekraft für Grabenräumlöffel und Gabeln.",
        "Integrierte Hochdurchfluss-Drehdurchführung versorgt Sortiergreifer, Erdbohrer und Verdichter.",
        "Hydraulischer Sicherheits-Schnellwechsler an der Unterseite mit mechanischer Verriegelungssicherung.",
        "Zentraler Schmierblock erleichtert das tägliche Abschmieren von Schneckentrieb und Bolzen.",
      ],
      fr: [
        "Double vérin protégé offrant un couple d’inclinaison symétrique pour godets de curage et fourches.",
        "Joint tournant central haut débit alimentant grappins, tarières et plaques sous l’attache.",
        "Attache rapide inférieure hydraulique à double sécurité avec ressort de verrouillage mécanique.",
        "Collecteur de graissage centralisé simplifiant l’entretien quotidien des axes et de la couronne.",
      ],
      es: [
        "Dos cilindros de inclinación protegidos con fuerza simétrica para cazos de limpieza y horquillas.",
        "Junta giratoria central de alto caudal para alimentar pinzas, ahoyadores y compactadores.",
        "Enganche rápido inferior hidráulico de doble bloqueo con muelle mecánico de seguridad.",
        "Bloque centralizado de engrase para agilizar el mantenimiento diario en obra.",
      ],
    },
    applications: {
      en: [
        "Municipal road reconstruction, stormwater culvert bedding, and curbstone placement.",
        "Precision embankment finishing and bridge abutment grading on 5–8t midi excavators.",
        "Multi-tool fleet contracts combining grading buckets, hydraulic grapples, and pallet forks.",
      ],
      de: [
        "Kommunaler Straßenbau, Rohrgraben-Bettung und Bordsteinversetzung im 5–8-t-Segment.",
        "Präzise Böschungs- und Widerlagerprofilierung ohne aufwendiges Nacharbeiten per Hand.",
        "Vielseitiger Flotteneinsatz mit Grabenräumlöffel, Sortiergreifer und Palettengabel.",
      ],
      fr: [
        "Réfection de voirie municipale, pose de buses pluviales et réglage de bordures.",
        "Finition de talus et d’abords d’ouvrages d’art sur pelles compactes de 5 à 8 tonnes.",
        "Chantiers multi-outils combinant godet de curage, grappin de tri et fourches.",
      ],
      es: [
        "Reconstrucción vial municipal, encamado de colectores y colocación de bordillos.",
        "Perfilado preciso de taludes y estribos con midiexcavadoras de 5 a 8 toneladas.",
        "Contratos multi-implemento con cazo orientable, pinza hidráulica y horquillas.",
      ],
    },
    selectionChecklist: {
      en: [
        "Match upper bracket to your machine (S40/S45/MS08/pin-on) and standardize lower coupler for existing buckets.",
        "Confirm whether high-flow lower auxiliary outlets are required for grapples or rotary tools.",
        "Check dipper arm width and pin diameter so bushings and hydraulic hose lengths arrive pre-fitted.",
      ],
      de: [
        "Stimmen Sie Kopfplatte (S40/S45/MS08/Bolzen) und unteren Wechsler auf Ihre Löffelflotte ab.",
        "Prüfen Sie, ob zusätzliche Hochdurchfluss-Abgänge für Greifer oder Erdbohrer benötigt werden.",
        "Geben Sie Stielbreite und Bolzendurchmesser an, damit Buchsen und Schläuche passend geliefert werden.",
      ],
      fr: [
        "Harmonisez l’interface supérieure (S40/S45/MS08/axes) et l’attache inférieure avec vos godets.",
        "Précisez si vous avez besoin de sorties auxiliaires haut débit pour grappin ou tarière.",
        "Communiquez largeur de balancier et diamètre d’axes pour un montage prêt à poser.",
      ],
      es: [
        "Defina el acople superior (S40/S45/MS08/bulones) y el enganche inferior compatible con sus cazos.",
        "Confirme si requiere salidas auxiliares inferiores de alto caudal para pinzas o ahoyadores.",
        "Envíe ancho de brazo y diámetro de bulón para suministrar casquillos y latiguillos a medida.",
      ],
    },
    internalLinks: {
      first: [{ slug: "tr-30-mini-excavator-tiltrotator", anchor: { en: "TR-30 Mini Excavator Hydraulic Tiltrotator (1.8–4.0 t)", de: "TR-30 Minibagger-Hydraulikschwenkvorrichtung (1,8–4,0 t)", fr: "Tiltrotateur hydraulique TR-30 pour mini-pelles (1,8–4,0 t)", es: "Tiltrotador hidráulico TR-30 para miniexcavadoras (1,8–4,0 t)" } }],
      second: [{ slug: "fm-1500-skid-steer-forestry-mulcher", anchor: { en: "FM-1500 Skid Steer Forestry Mulcher", de: "FM-1500 Forstmulcher für Radlader", fr: "Broyeur forestier FM-1500", es: "Mulchador forestal FM-1500" } }]
    }
  },
  {
    slug: "fm-1500-skid-steer-forestry-mulcher",
    sku: "FM-1500",
    category: "forestry-mulchers",
    categoryMessageKey: "forestryMulchers",
    featuredBlueOcean: true,
    image: "/images/forestry-mulcher-fm1500.jpg",
    imageAlt: {
      en: "FM-1500 hydraulic forestry mulcher drum attachment with fixed carbide teeth for high-flow skid steer loaders",
      de: "FM-1500 hydraulischer Kompaktlader-Forstmulcher mit feststehenden Hartmetallzähnen für High-Flow-Lader",
      fr: "Broyeur forestier hydraulique FM-1500 à dents carbure fixes pour chargeuses compactes haut débit",
      es: "Trituradora forestal hidráulica FM-1500 con dientes fijos de carburo para minicargadoras de alto caudal",
    },
    carrierRange: "Skid Steer / CTL (High-Flow)",
    hydraulicFlow: "85–150 L/min",
    maxPressure: "250 bar",
    weight: "820 kg",
    name: {
      en: "FM-1500 Skid Steer Hydraulic Forestry Mulcher",
      de: "FM-1500 Kompaktlader Hydraulik-Forstmulcher",
      fr: "Broyeur forestier hydraulique FM-1500 pour chargeuse compacte",
      es: "Trituradora forestal hidráulica FM-1500 para minicargadora",
    },
    shortTitle: {
      en: "FM-1500 Forestry Mulcher",
      de: "FM-1500 Forstmulcher",
      fr: "Broyeur forestier FM-1500",
      es: "Trituradora forestal FM-1500",
    },
    seoTitle: {
      en: "FM-1500 Skid Steer Hydraulic Forestry Mulcher | 100Attach",
      de: "FM-1500 Kompaktlader Hydraulik-Forstmulcher | 100Attach",
      fr: "Broyeur forestier hydraulique FM-1500 | 100Attach",
      es: "Trituradora forestal hidráulica FM-1500 | 100Attach",
    },
    seoDescription: {
      en: "FM-1500 skid steer hydraulic forestry mulcher: 1,500 mm cut width, 32 fixed carbide teeth, 85-150 L/min high-flow drive, up to 180 mm limbs. Request quote.",
      de: "FM-1500 Kompaktlader-Forstmulcher: 1.500 mm Arbeitsbreite, 32 Hartmetallzähne, 85–150 l/min High-Flow, bis 180 mm Aststärke. Jetzt Angebot anfordern.",
      fr: "Broyeur forestier FM-1500 pour chargeuse compacte : largeur 1 500 mm, 32 dents carbure fixes, débit 85–150 L/min, branches jusqu’à 180 mm. Devis direct.",
      es: "Trituradora forestal FM-1500 para minicargadora: 1500 mm de corte, 32 dientes de carburo, 85–150 L/min y ramas hasta 180 mm. Solicite cotización.",
    },
    summary: {
      en: "High-flow drum forestry mulcher for skid steers and compact track loaders, engineered with 32 replaceable fixed tungsten carbide teeth to clear dense brush, saplings, and limbs up to 180 mm.",
      de: "Leistungsstarker High-Flow-Forstmulcher für Kompakt- und Raupenlader mit 32 auswechselbaren Hartmetallzähnen zum Mulchen von dichtem Unterholz und Stämmen bis 180 mm.",
      fr: "Broyeur forestier à rotor fixe pour chargeuses compactes haut débit, doté de 32 dents carbure remplaçables pour broyer broussailles denses et bois jusqu’à 180 mm.",
      es: "Trituradora forestal de tambor de alto caudal para minicargadoras con 32 dientes fijos de carburo reemplazables para maleza densa y troncos de hasta 180 mm.",
    },
    specs: [
      { label: { en: "Working Cutting Width", de: "Arbeitsbreite", fr: "Largeur de travail", es: "Ancho útil de corte" }, value: "1,500 mm (59 in)" },
      { label: { en: "Overall Frame Width", de: "Gesamtbreite", fr: "Largeur hors tout", es: "Ancho total" }, value: "1,740 mm (68.5 in)" },
      { label: { en: "Required Hydraulic Flow", de: "Erforderliche Ölmenge", fr: "Débit hydraulique requis", es: "Caudal hidráulico requerido" }, value: "85 – 150 L/min (22 – 40 GPM)" },
      { label: { en: "Operating Pressure", de: "Betriebsdruck", fr: "Pression de service", es: "Presión de trabajo" }, value: "200 – 250 bar (2,900 – 3,625 PSI)" },
      { label: { en: "Max Mulching Diameter", de: "Max. Schnittdurchmesser", fr: "Diamètre max. broyé", es: "Diámetro máx. de corte" }, value: "Up to 180 mm hardwood/brush" },
      { label: { en: "Rotor & Teeth Layout", de: "Rotor & Bestückung", fr: "Rotor et dents", es: "Rotor y dientes" }, value: "Helical balanced drum, 32 fixed carbide teeth" },
      { label: { en: "Hydraulic Motor & Drive", de: "Hydraulikmotor & Antrieb", fr: "Moteur hydraulique & transmission", es: "Motor hidráulico y transmisión" }, value: "Variable-displacement piston motor + poly-V belt" },
      { label: { en: "Mounting Interface", de: "Anbauaufnahme", fr: "Interface porteur", es: "Sistema de anclaje" }, value: "Universal SAE Skid Steer Quick-Attach" },
      { label: { en: "Operating Weight", de: "Eigengewicht", fr: "Poids en ordre de marche", es: "Peso operativo" }, value: "820 kg" },
    ],
    features: {
      en: [
        "Dynamically balanced helical drum with 32 bolt-on double-edge tungsten carbide teeth for rapid recovery between cuts.",
        "Integrated pressure gauge visible from the cab lets operators monitor rotor load and prevent stalling.",
        "Adjustable push bar with serrated brush rakes directs saplings away from the cab and feeds debris smoothly.",
        "Heavy-duty double-row front safety chains, replaceable NM400 wear skids, and integrated anti-cavitation valve block.",
      ],
      de: [
        "Dynamisch ausgewuchteter Spiralrotor mit 32 verschraubten Hartmetallzähnen für schnellen Wiederanlauf.",
        "Von der Kabine ablesbares Druckmanometer zur optimalen Laststeuerung ohne Abwürgen.",
        "Verstellbarer Drückerbügel führt Jungwuchs kontrolliert dem Rotor zu und schützt die Maschine.",
        "Doppelreihige Schutzketten, wechselbare NM400-Gleitkufen und integriertes Nachsaug- und Druckventil.",
      ],
      fr: [
        "Rotor hélicoïdal équilibré dynamiquement avec 32 dents carbure boulonnées pour une reprise rapide.",
        "Manomètre de pression visible depuis la cabine afin de piloter la charge du rotor.",
        "Barre de poussée réglable orientant les arbustes vers le rotor loin du pare-brise porteur.",
        "Double rideau de chaînes anti-projections, patins NM400 remplaçables et bloc anti-cavitation.",
      ],
      es: [
        "Tambor helicoidal balanceado dinámicamente con 32 dientes de carburo atornillados de rápida recuperación.",
        "Manómetro de presión visible desde cabina para controlar la carga del rotor en tiempo real.",
        "Barra empujadora regulable que abate arbustos y protege la cabina del operador.",
        "Doble cortina frontal de cadenas, patines antidesgaste NM400 y bloque anticavitación integrado.",
      ],
    },
    applications: {
      en: [
        "Wildfire fuel-break clearing, pipeline corridors, and utility powerline right-of-way maintenance.",
        "Overgrown ranch land reclamation, orchard cleanup, and commercial site preparation.",
        "Storm-damaged timber cleanup and roadside invasive brush mulching.",
      ],
      de: [
        "Brandschutzschneisen, Pipeline-Trassen und Pflege von Freileitungskorridoren.",
        "Flächenräumung, Rückgewinnung verbuschter Nutzflächen und Baufeldfreimachung.",
        "Sturmholz-Aufarbeitung und kommunale Bankett- und Gehölzpflege.",
      ],
      fr: [
        "Création de pare-feux, entretien de couloirs de lignes électriques et pipelines.",
        "Défrichage de parcelles en friche, vergers et préparation de terrains constructibles.",
        "Nettoyage après tempête et broyage d’accotements envahis par les ligneux.",
      ],
      es: [
        "Apertura de cortafuegos, mantenimiento de derechos de vía en líneas eléctricas y ductos.",
        "Recuperación de fincas con matorral denso y preparación de terrenos de obra.",
        "Limpieza tras tormentas y desbroce forestal en márgenes de carreteras.",
      ],
    },
    selectionChecklist: {
      en: [
        "Verify carrier high-flow auxiliary output (L/min or GPM) and confirm a dedicated low-pressure case drain port.",
        "Ensure the carrier cab is fitted with polycarbonate forestry impact glazing before mulching overhead brush.",
        "Confirm flat-face quick-disconnect coupler sizes (1/2 in vs. 3/4 in) and desired tooth profile (carbide vs. knife).",
      ],
      de: [
        "Prüfen Sie die High-Flow-Ölmenge (l/min) und das Vorhandensein einer drucklosen Leckölleitung.",
        "Stellen Sie sicher, dass Ihr Lader über eine Polycarbonat-Forstschutztür verfügt.",
        "Nennen Sie die Kupplungsgrößen (1/2\" oder 3/4\" Flat-Face) für eine anschlussfertige Lieferung.",
      ],
      fr: [
        "Vérifiez le débit haut débit disponible (L/min) ainsi que la présence d’un drain de carter direct.",
        "Assurez-vous que la cabine porteur dispose d’un vitrage polycarbonate forestier adapté.",
        "Indiquez le diamètre des coupleurs face plane (1/2\" ou 3/4\") pour une livraison prête à raccorder.",
      ],
      es: [
        "Verifique el caudal High-Flow (L/min o GPM) y confirme línea dedicada de drenaje de carcasa.",
        "Asegure que la cabina cuente con puerta forestal de policarbonato resistente a impactos.",
        "Indique el tamaño de los acoples rápidos cara plana (1/2\" o 3/4\") para suministro listo para instalar.",
      ],
    },
    internalLinks: {
      first: [{ slug: "grapple", anchor: { en: "Rotating Demolition & Timber Grapple RG-360", de: "Drehgreifer RG-360", fr: "Grappin tournant RG-360", es: "Pinza giratoria RG-360" } }],
      second: [{ slug: "brush-cutter", anchor: { en: "Reinforced Brush Cutter BC-1200", de: "Verstärkter Freischneider BC-1200", fr: "Débroussailleuse BC-1200", es: "Desbrozadora BC-1200" } }]
    }
  },
  {
    slug: "hydraulic-breaker",
    sku: "MB-450",
    category: "breakers",
    categoryMessageKey: "hydraulicBreaker",
    featuredBlueOcean: false,
    image: "/images/hydraulic-breaker.jpg",
    imageAlt: {
      en: "MB-450 silent box-type hydraulic breaker hammer attachment for mini excavators",
      de: "MB-450 schallgedämpfter Hydraulikhammer in Kastenbauweise für Minibagger",
      fr: "Brise-roche hydraulique silencieux MB-450 en caisson fermé pour mini-pelles",
      es: "Martillo hidráulico silencioso tipo caja MB-450 para miniexcavadoras",
    },
    carrierRange: "1.5–9.0 t",
    hydraulicFlow: "25–80 L/min",
    maxPressure: "160 bar",
    weight: "145–380 kg",
    name: {
      en: "MB-Series Mini Excavator Hydraulic Breaker",
      de: "MB-Serie Hydraulikhammer für Minibagger",
      fr: "Brise-roche hydraulique série MB pour mini-pelle",
      es: "Martillo hidráulico serie MB para miniexcavadora",
    },
    shortTitle: {
      en: "Hydraulic Breaker",
      de: "Hydraulikhammer",
      fr: "Brise-roche hydraulique",
      es: "Martillo hidráulico",
    },
    seoTitle: {
      en: "MB-Series Mini Excavator Hydraulic Breaker | 100Attach",
      de: "MB-Serie Hydraulikhammer für 1,5–9-t-Bagger | 100Attach",
      fr: "Brise-roche hydraulique série MB (1,5–9 t) | 100Attach",
      es: "Martillo hidráulico serie MB (1,5–9 t) | 100Attach",
    },
    seoDescription: {
      en: "Silent box-type hydraulic breakers for 1.5-9t mini excavators. Heat-treated alloy chisel, nitrogen-assisted impact piston, OEM pin brackets. Request quote.",
      de: "Schallgedämpfte Hydraulikhämmer für 1,5–9-t-Minibagger mit wärmebehandeltem Meißel, Stickstoffspeicher und OEM-Aufnahme. Angebot anfordern.",
      fr: "Brise-roches hydrauliques silencieux pour mini-pelles 1,5–9 t : pointe traitée, accumulateur azote et platine OEM sur mesure. Demandez un devis.",
      es: "Martillos hidráulicos silenciosos para miniexcavadoras de 1,5–9 t con puntero tratado térmicamente y cabezal OEM a medida. Solicite cotización.",
    },
    summary: {
      en: "Low-noise box-housed hydraulic breakers matched to 1.5–9.0 t excavators for breaking reinforced concrete slabs, asphalt, and rock trenches.",
      de: "Schallgedämpfte Kasten-Hydraulikhämmer für 1,5–9,0-t-Bagger zum Aufbrechen von Betonplatten, Asphalt und felsigen Gräben.",
      fr: "Brise-roches hydrauliques en caisson insonorisé pour pelles de 1,5 à 9,0 t, conçus pour le béton armé, l’enrobé et la roche.",
      es: "Martillos hidráulicos silenciosos tipo caja para excavadoras de 1,5 a 9,0 t en demolición de hormigón, asfalto y zanja en roca.",
    },
    specs: [
      { label: { en: "Carrier Weight Range", de: "Trägergeräte-Klasse", fr: "Tonnage porteur", es: "Peso del portador" }, value: "1.5 – 9.0 t (MB-200 to MB-680)" },
      { label: { en: "Chisel Diameter", de: "Meißeldurchmesser", fr: "Diamètre d’outil", es: "Diámetro de puntero" }, value: "45 / 53 / 68 / 75 mm" },
      { label: { en: "Operating Flow", de: "Ölmenge", fr: "Débit hydraulique", es: "Caudal operativo" }, value: "25 – 80 L/min" },
      { label: { en: "Operating Pressure", de: "Betriebsdruck", fr: "Pression de service", es: "Presión operativa" }, value: "90 – 160 bar" },
      { label: { en: "Impact Rate", de: "Schlagzahl", fr: "Cadence de frappe", es: "Frecuencia de impacto" }, value: "500 – 1,100 bpm" },
    ],
    features: {
      en: [
        "Fully enclosed vibration-damped box housing cuts jobsite noise and shields the carrier boom.",
        "Supplied complete with two chisels, nitrogen charging gauge kit, hydraulic hoses, and matched top bracket.",
        "Precision-honed cylinder and Viton/PU seal kits tested under operating impact pressure.",
      ],
      de: [
        "Vollgekapseltes, vibrationsgedämpftes Gehäuse reduziert Lärmpegel und schont den Baggerausleger.",
        "Lieferung inklusive zwei Meißeln, Stickstoff-Prüfset, Hydraulikschläuchen und passender Kopfplatte.",
        "Präzisionsgehonte Zylinderlaufbahn mit druckgeprüften Dichtungssätzen.",
      ],
      fr: [
        "Caisson fermé amorti limitant les nuisances sonores en zone urbaine et les vibrations sur flèche.",
        "Livré avec deux outils, kit de charge azote, flexibles hydrauliques et platine adaptée.",
        "Cylindre rodé de précision équipé de joints testés sous pression de service.",
      ],
      es: [
        "Carcasa cerrada con amortiguación que reduce el ruido urbano y protege la pluma.",
        "Incluye dos punteros, kit de carga de nitrógeno, mangueras hidráulicas y cabezal a medida.",
        "Cilindro rectificado de precisión con retenes probados bajo presión de trabajo.",
      ],
    },
    applications: {
      en: ["Concrete driveway and foundation demolition", "Asphalt trench cutting", "Secondary boulder breaking"],
      de: ["Abbruch von Betonflächen und Fundamenten", "Asphalt-Aufbruch im Leitungsbau", "Nachzerkleinern von Felsbrocken"],
      fr: ["Démolition de dalles béton et fondations", "Ouverture de tranchées enrobées", "Pétardage secondaire de blocs"],
      es: ["Demolición de losas y cimientos", "Corte de asfalto en zanjas urbanas", "Reducción secundaria de roca"],
    },
    selectionChecklist: {
      en: ["Confirm carrier tonnage and one-way hammer return line to tank.", "Provide pin diameter, dipper width, and pin centers."],
      de: ["Prüfen Sie Baggergewicht und freien Rücklauf der Hammerhydraulik zum Tank.", "Geben Sie Bolzendurchmesser, Stielbreite und Achsabstand an."],
      fr: ["Vérifiez le tonnage et la présence d’un retour direct réservoir pour BRH.", "Précisez diamètre d’axe, largeur de balancier et entraxe."],
      es: ["Confirme el peso de la máquina y línea de retorno libre al tanque.", "Indique diámetro de bulón, ancho de brazo y distancia entre ejes."],
    },
    internalLinks: {
      first: [{ slug: "compactor-plate", anchor: { en: "Hydraulic Plate Compactor CP-350", de: "Hydraulik-Plattenverdichter CP-350", fr: "Plaque vibrante CP-350", es: "Placa vibradora CP-350" } }],
      second: [{ slug: "trencher", anchor: { en: "Trencher HT-1200", de: "Grabenfräse HT-1200", fr: "Trancheuse HT-1200", es: "Zanjadora HT-1200" } }]
    }
  },
  {
    slug: "earth-auger",
    sku: "EA-4500",
    category: "augers",
    categoryMessageKey: "earthAuger",
    featuredBlueOcean: false,
    image: "/images/earth-auger.jpg",
    imageAlt: {
      en: "EA-4500 planetary hydraulic earth auger drive unit with heavy duty flighting for mini excavators",
      de: "EA-4500 hydraulischer Planetengetriebe-Erdbohrer mit Bohrschnecke für Minibagger",
      fr: "Tarière hydraulique à réducteur planétaire EA-4500 avec vrille pour mini-pelles",
      es: "Ahoyador hidráulico planetario EA-4500 con barrena helicoidal para miniexcavadoras",
    },
    carrierRange: "1.5–8.0 t",
    hydraulicFlow: "30–85 L/min",
    maxPressure: "210 bar",
    weight: "72–148 kg",
    name: {
      en: "EA-Series Planetary Hydraulic Earth Auger",
      de: "EA-Serie Planetengetriebe-Erdbohrer",
      fr: "Tarière hydraulique planétaire série EA",
      es: "Ahoyador hidráulico planetario serie EA",
    },
    shortTitle: {
      en: "Earth Auger",
      de: "Erdbohrer",
      fr: "Tarière hydraulique",
      es: "Ahoyador hidráulico",
    },
    seoTitle: {
      en: "EA-Series Excavator Hydraulic Earth Auger | 100Attach",
      de: "EA-Serie Hydraulik-Erdbohrer für Minibagger | 100Attach",
      fr: "Tarière hydraulique série EA pour mini-pelle | 100Attach",
      es: "Ahoyador hidráulico serie EA para excavadora | 100Attach",
    },
    seoDescription: {
      en: "High-torque planetary hydraulic earth augers for 1.5-8t excavators and skid steers. 150-600 mm rock and soil flights, non-dislodgement shaft. Get a quote.",
      de: "Drehmomentstarke Planeten-Erdbohrer für 1,5–8-t-Bagger und Kompaktlader: 150–600 mm Erd- und Felsbohrer, gesicherte Antriebswelle. Angebot anfordern.",
      fr: "Tarières hydrauliques planétaires pour mini-pelles 1,5–8 t : vrilles terre et roche 150 à 600 mm, arbre sécurisé. Demandez un devis direct.",
      es: "Ahoyadores hidráulicos planetarios para excavadoras de 1,5–8 t: barrenas de 150 a 600 mm para suelo y roca con eje seguro. Solicite cotización.",
    },
    summary: {
      en: "Planetary-gear hydraulic auger drives with replaceable tungsten-carbide rock or earth flighting for fencing, solar pile holes, and tree planting.",
      de: "Hydraulische Planetengetriebe-Bohrantriebe mit wechselbaren Erd- oder Felsbohrschnecken für Zaunbau, Solarpfähle und Pflanzlöcher.",
      fr: "Têtes de tarière à réducteur planétaire avec vrilles terre ou roche pour clôtures, pieux solaires et plantations.",
      es: "Unidades de perforación planetarias con barrenas para tierra o roca en cercados, cimentación solar y plantación.",
    },
    specs: [
      { label: { en: "Carrier Class", de: "Trägerklasse", fr: "Porteur", es: "Portador" }, value: "1.5 – 8.0 t / Skid Steer" },
      { label: { en: "Output Torque", de: "Abtriebsdrehmoment", fr: "Couple de sortie", es: "Par de salida" }, value: "2,400 – 6,500 Nm" },
      { label: { en: "Auger Flight Diameters", de: "Bohrdurchmesser", fr: "Diamètres de vrille", es: "Diámetros de barrena" }, value: "150 – 600 mm (65 mm hex / 75 mm sq)" },
      { label: { en: "Hydraulic Flow", de: "Ölmenge", fr: "Débit requis", es: "Caudal hidráulico" }, value: "30 – 85 L/min @ 170 – 210 bar" },
    ],
    features: {
      en: [
        "Single-piece non-dislodgement drive shaft prevents shaft drop even under heavy rock torque.",
        "Available with double-pin cradle hitch for excavator quick couplers or universal SAE skid steer frame.",
        "Replaceable tungsten-tip teeth and hardened pilot heads suited to clay, shale, and compacted fill.",
      ],
      de: [
        "Einteilige gesicherte Antriebswelle verhindert das Herausgleiten bei hoher Felsbelastung.",
        "Lieferbar mit Doppelbolzen-Pendelaufnahme für Bagger oder SAE-Kompaktlader-Rahmen.",
        "Wechselbare Hartmetall-Schneidzähne und gehärtete Zentrierspitzen für Ton und Schiefer.",
      ],
      fr: [
        "Arbre d’entraînement monobloc sécurisé empêchant tout décrochage sous fort couple.",
        "Disponible en berceau pendulaire double axe ou châssis universel pour chargeuse.",
        "Dents carbure et pointes pilotes remplaçables pour argile, schiste et sols compactés.",
      ],
      es: [
        "Eje de salida monobloque asegurado que evita desprendimientos bajo par elevado.",
        "Disponible con soporte pendular para excavadora o bastidor universal SAE para minicargadora.",
        "Dientes de carburo y puntas guía reemplazables para arcilla, pizarra y suelo compacto.",
      ],
    },
    applications: {
      en: ["Utility pole & fence post drilling", "Solar farm foundation holes", "Tree planting & micropiles"],
      de: ["Zaunpfosten- und Mastbohrungen", "Gründungsbohrungen für Solarparks", "Pflanzlöcher und Mikropfähle"],
      fr: ["Forage de poteaux et clôtures", "Fondations de parcs photovoltaïques", "Plantations et micropieux"],
      es: ["Perforación para postes y cercados", "Cimentación de parques solares", "Plantación y micropilotes"],
    },
    selectionChecklist: {
      en: ["Select drive torque rating based on ground hardness (soil vs. fractured rock).", "Confirm auger diameters and extension shaft depth required."],
      de: ["Wählen Sie das Drehmoment passend zur Bodenklasse (Erdreich vs. Fels).", "Nennen Sie gewünschte Bohrdurchmesser und Verlängerungslängen."],
      fr: ["Choisissez le couple selon la nature du sol (terre ou roche fracturée).", "Indiquez les diamètres de vrille et rallonges souhaitées."],
      es: ["Seleccione el par según la dureza del terreno (suelo o roca fracturada).", "Confirme diámetros de barrena y extensiones requeridas."],
    },
    internalLinks: {
      first: [{ slug: "quick-coupler", anchor: { en: "Quick Coupler QC-40D", de: "Schnellwechsler QC-40D", fr: "Attache rapide QC-40D", es: "Acople rápido QC-40D" } }],
      second: [{ slug: "grapple", anchor: { en: "Rotating Demolition & Timber Grapple RG-360", de: "Drehgreifer RG-360", fr: "Grappin tournant RG-360", es: "Pinza giratoria RG-360" } }]
    }
  },
  {
    slug: "grapple",
    sku: "RG-360",
    category: "grapples",
    categoryMessageKey: "grapple",
    featuredBlueOcean: false,
    image: "/images/hydraulic-grapple.jpg",
    imageAlt: {
      en: "RG-360 360 degree hydraulic rotating sorting and log grapple attachment for compact excavators",
      de: "RG-360 hydraulischer 360-Grad-Sortier- und Holzgreifer für Kompaktbagger",
      fr: "Grappin de tri et forestier rotatif hydraulique RG-360 à 360 degrés pour pelles compactes",
      es: "Pinza hidráulica giratoria 360 grados RG-360 para demolición y madera en excavadoras compactas",
    },
    carrierRange: "2.0–9.0 t",
    hydraulicFlow: "30–70 L/min",
    maxPressure: "240 bar",
    weight: "185–420 kg",
    name: {
      en: "RG-Series 360° Hydraulic Rotating Grapple",
      de: "RG-Serie 360° Hydraulik-Sortier- & Holzgreifer",
      fr: "Grappin rotatif hydraulique 360° série RG",
      es: "Pinza giratoria hidráulica 360° serie RG",
    },
    shortTitle: {
      en: "Rotating Grapple",
      de: "Sortiergreifer",
      fr: "Grappin rotatif",
      es: "Pinza giratoria",
    },
    seoTitle: {
      en: "RG-Series Hydraulic Rotating Grapple (2-9t) | 100Attach",
      de: "RG-Serie 360° Hydraulik-Sortiergreifer (2–9 t) | 100Attach",
      fr: "Grappin rotatif hydraulique 360° série RG | 100Attach",
      es: "Pinza giratoria hidráulica 360° serie RG | 100Attach",
    },
    seoDescription: {
      en: "360-deg hydraulic rotating demolition and log grapples for 2-9t excavators. NM400 steel jaws, synchronized cylinders, check valve safety. Get a quote.",
      de: "360°-Hydraulik-Sortier- und Holzgreifer für 2–9-t-Bagger mit NM400-Greifarmen, Synchronzylindern und Lasthalteventil. Jetzt Angebot anfordern.",
      fr: "Grappins rotatifs 360° de tri et démolition pour pelles 2–9 t : mâchoires acier NM400, vérins synchronisés, clapet de sécurité. Demandez un devis.",
      es: "Pinzas giratorias hidráulicas 360° para excavadoras de 2–9 t con mordazas NM400, cilindros sincronizados y válvula de retención. Solicite cotización.",
    },
    summary: {
      en: "Continuous 360° hydraulic rotating demolition, stone, and timber grapples fabricated from wear-resistant NM400 plate with synchronized closing kinematics.",
      de: "Endlos drehbare 360°-Sortier-, Stein- und Holzgreifer aus verschleißfestem NM400-Stahl mit synchronisierter Schließkinematik.",
      fr: "Grappins rotatifs 360° de tri, pierre et bois en acier anti-abrasion NM400 à fermeture synchronisée.",
      es: "Pinzas giratorias 360° para demolición, piedra y madera fabricadas en acero NM400 con cierre sincronizado.",
    },
    specs: [
      { label: { en: "Carrier Class", de: "Trägerklasse", fr: "Porteur", es: "Portador" }, value: "2.0 – 9.0 t" },
      { label: { en: "Max Jaw Opening", de: "Öffnungsweite", fr: "Ouverture maximale", es: "Apertura máxima" }, value: "980 – 1,450 mm" },
      { label: { en: "Rotation", de: "Drehbereich", fr: "Rotation", es: "Rotación" }, value: "360° continuous hydraulic motor" },
      { label: { en: "Jaw Material", de: "Werkstoff Greifarme", fr: "Acier des mâchoires", es: "Material de mordazas" }, value: "NM400 / Hardox 400 wear steel" },
    ],
    features: {
      en: [
        "Integrated load-holding check valve keeps logs and demolition blocks clamped during pressure drops.",
        "Reversible bolted cutting edges on sorting models extend service life in abrasive rubble.",
        "Available in 2-hose diverter-valve or 4-hose direct rotate/clamp hydraulic configurations.",
      ],
      de: [
        "Integriertes Lasthalteventil hält Stämme und Betonblöcke sicher bei Druckabfall.",
        "Wende- und verschraubbare Schneidkanten verlängern die Standzeit im Bauschutt.",
        "Wahlweise mit 2-Schlauch-Umschaltventil oder 4-Schlauch-Direktsteuerung erhältlich.",
      ],
      fr: [
        "Clapet de retenue intégré maintenant la prise en cas de chute de pression.",
        "Lames d’usure réversibles boulonnées prolongeant la durée de vie en gravats abrasifs.",
        "Disponible en version 2 flexibles avec électrovanne ou 4 flexibles directs.",
      ],
      es: [
        "Válvula de retención integrada que mantiene la sujeción ante caídas de presión.",
        "Cuchillas atornilladas reversibles para prolongar la vida útil en escombros.",
        "Disponible con kit de 2 mangueras con electroválvula o 4 mangueras directas.",
      ],
    },
    applications: {
      en: ["Selective building demolition & sorting", "Storm timber & brush loading", "Stone retaining wall placement"],
      de: ["Selektiver Rückbau und Baustoffsortierung", "Holz- und Schnittgutverladung", "Versetzen von Natursteinblöcken"],
      fr: ["Démolition sélective et tri de déchets", "Manutention de grumes et rémanents", "Pose d’enrochements"],
      es: ["Demolición selectiva y clasificación", "Carga de troncos y restos forestales", "Colocación de escollera y piedra"],
    },
    selectionChecklist: {
      en: ["Choose open-tine log jaws or perforated demolition sorting shells.", "Confirm 2-line vs. 4-line excavator auxiliary circuits."],
      de: ["Wählen Sie zwischen offenen Holzgreifer-Zinken oder gelochten Sortierschalen.", "Bestätigen Sie 2- oder 4-Leitungs-Zusatzhydraulik."],
      fr: ["Sélectionnez mâchoires forestières ou coquilles ajourées de tri.", "Confirmez l’équipement porteur 2 ou 4 lignes."],
      es: ["Elija mordazas abiertas para madera o valvas perforadas de clasificación.", "Confirme circuito auxiliar de 2 o 4 líneas."],
    },
    internalLinks: {
      first: [{ slug: "fm-1500-skid-steer-forestry-mulcher", anchor: { en: "FM-1500 Skid Steer Forestry Mulcher", de: "FM-1500 Forstmulcher für Radlader", fr: "Broyeur forestier FM-1500", es: "Mulchador forestal FM-1500" } }],
      second: [{ slug: "earth-auger", anchor: { en: "Planetary Hydraulic Auger EA-4500", de: "Planeten-Bohrantrieb EA-4500", fr: "Foreuse planétaire EA-4500", es: "Ahoyador planetario EA-4500" } }]
    }
  },
  {
    slug: "brush-cutter",
    sku: "BC-1200",
    category: "cutters",
    categoryMessageKey: "brushCutter",
    featuredBlueOcean: false,
    image: "/images/brush-cutter.jpg",
    imageAlt: {
      en: "BC-1200 hydraulic rotary brush cutter deck for skid steer loaders and mini excavators",
      de: "BC-1200 hydraulischer Kreiselmulcher und Freischneider für Kompaktlader und Bagger",
      fr: "Débroussailleuse rotative hydraulique BC-1200 pour chargeuses compactes et mini-pelles",
      es: "Desbrozadora rotativa hidráulica BC-1200 para minicargadoras y miniexcavadoras",
    },
    carrierRange: "3.0–8.0 t / Skid Steer",
    hydraulicFlow: "55–95 L/min",
    maxPressure: "210 bar",
    weight: "340–580 kg",
    name: {
      en: "BC-Series Hydraulic Rotary Brush Cutter",
      de: "BC-Serie Hydraulik-Freischneider & Mulcher",
      fr: "Débroussailleuse hydraulique rotative série BC",
      es: "Desbrozadora hidráulica rotativa serie BC",
    },
    shortTitle: {
      en: "Brush Cutter",
      de: "Freischneider",
      fr: "Débroussailleuse",
      es: "Desbrozadora",
    },
    seoTitle: {
      en: "BC-Series Hydraulic Brush Cutter (3-8t) | 100Attach",
      de: "BC-Serie Hydraulik-Freischneider für Bagger & Lader | 100Attach",
      fr: "Débroussailleuse hydraulique série BC | 100Attach",
      es: "Desbrozadora hidráulica serie BC | 100Attach",
    },
    seoDescription: {
      en: "Heavy-duty hydraulic brush cutters for skid steers and 3-8t excavators. 1,000-1,800 mm cut widths, swing-back forged blades, direct drive. Request quote.",
      de: "Robuste Hydraulik-Freischneider für Kompaktlader und 3–8-t-Bagger: 1.000–1.800 mm Schnittbreite, Pendelmesser und Direktantrieb. Angebot anfordern.",
      fr: "Débroussailleuses hydrauliques pour chargeuses et pelles 3–8 t : coupe 1 000–1 800 mm, lames escamotables forgées. Demandez un devis.",
      es: "Desbrozadoras hidráulicas para minicargadoras y excavadoras de 3–8 t: corte 1000–1800 mm y cuchillas oscilantes forjadas. Solicite cotización.",
    },
    summary: {
      en: "Heavy-deck hydraulic brush cutters for clearing tall grass, dense saplings, and roadside vegetation up to 100 mm diameter.",
      de: "Stabile Hydraulik-Mulchdecks zum Freischneiden von hohem Gras, Gestrüpp und Böschungsbewuchs bis 100 mm Durchmesser.",
      fr: "Plateaux de débroussaillage hydrauliques pour herbes hautes, ronces et jeunes pousses jusqu’à 100 mm.",
      es: "Desbrozadoras de chasis reforzado para maleza alta, zarzas y arbustos de hasta 100 mm.",
    },
    specs: [
      { label: { en: "Cutting Widths", de: "Schnittbreiten", fr: "Largeurs de coupe", es: "Anchos de corte" }, value: "1,000 / 1,200 / 1,500 / 1,800 mm" },
      { label: { en: "Hydraulic Flow", de: "Ölmenge", fr: "Débit requis", es: "Caudal hidráulico" }, value: "55 – 95 L/min" },
      { label: { en: "Max Sapling Capacity", de: "Max. Aststärke", fr: "Capacité de coupe", es: "Diámetro de corte" }, value: "Up to 100 mm" },
      { label: { en: "Blade Carrier", de: "Messerträger", fr: "Porte-lames", es: "Portacuchillas" }, value: "Flywheel disc with 3 forged swing blades" },
    ],
    features: {
      en: [
        "Forged swing-back blades absorb rock impacts without shearing the drive gearbox.",
        "Overrun safety valve allows the blade flywheel to spin down smoothly when auxiliary flow stops.",
        "Front debris chains and bolt-on wear runners protect operators and prevent scalping.",
      ],
      de: [
        "Geschmiedete Pendelmesser weichen Steinen aus und schützen das Antriebsgetriebe.",
        "Nachlauf-Sicherheitsventil lässt die Schwungscheibe beim Abschalten sanft auslaufen.",
        "Schutzketten und austauschbare Gleitkufen reduzieren Auswurf und Bodenkontakt.",
      ],
      fr: [
        "Lames forgées escamotables absorbant les chocs sur pierres sans endommager le renvoi.",
        "Soupape de roue libre permettant une décélération progressive du volant d’inertie.",
        "Chaînes frontales et patins d’usure remplaçables pour un travail sécurisé.",
      ],
      es: [
        "Cuchillas forjadas retráctiles que absorben impactos contra piedras protegiendo la transmisión.",
        "Válvula de inercia que permite la detención progresiva del plato al cortar el caudal.",
        "Cadenas protectoras y patines atornillados para reducir proyecciones.",
      ],
    },
    applications: {
      en: ["Highway verge and ditch clearing", "Fence-line & pasture reclamation", "Municipal park & trail maintenance"],
      de: ["Straßenbankett- und Grabenpflege", "Weide- und Zaunrand-Freischnitt", "Kommunale Park- und Wegepflege"],
      fr: ["Fauchage d’accotements et fossés", "Entretien de pâtures et bordures", "Maintenance de sentiers municipaux"],
      es: ["Desbroce de cunetas y arcenes", "Limpieza de lindes y pastizales", "Mantenimiento municipal de caminos"],
    },
    selectionChecklist: {
      en: ["Specify excavator pin mount or skid steer SAE quick-attach frame.", "Confirm auxiliary flow and case-drain availability."],
      de: ["Geben Sie Baggeraufnahme oder SAE-Kompaktladerplatte an.", "Prüfen Sie Ölmenge und Leckölanschluss."],
      fr: ["Précisez montage sur pelle ou chargeuse compacte SAE.", "Confirmez débit auxiliaire et retour drain."],
      es: ["Indique montaje para excavadora o placa SAE de minicargadora.", "Verifique caudal auxiliar y drenaje."],
    },
    internalLinks: {
      first: [{ slug: "fm-1500-skid-steer-forestry-mulcher", anchor: { en: "FM-1500 Skid Steer Forestry Mulcher", de: "FM-1500 Forstmulcher für Radlader", fr: "Broyeur forestier FM-1500", es: "Mulchador forestal FM-1500" } }],
      second: [{ slug: "grapple", anchor: { en: "Rotating Demolition & Timber Grapple RG-360", de: "Drehgreifer RG-360", fr: "Grappin tournant RG-360", es: "Pinza giratoria RG-360" } }]
    }
  },
  {
    slug: "trencher",
    sku: "HT-1200",
    category: "trenchers",
    categoryMessageKey: "trencher",
    featuredBlueOcean: false,
    image: "/images/hydraulic-trencher.jpg",
    imageAlt: {
      en: "HT-1200 hydraulic digging chain trencher attachment with spoil auger for skid steer loaders",
      de: "HT-1200 hydraulische Ketten-Grabenfräse mit Räumschnecke für Kompaktlader",
      fr: "Trancheuse hydraulique à chaîne HT-1200 avec vis d'évacuation pour chargeuses compactes",
      es: "Zanjadora hidráulica de cadena HT-1200 con tornillo sinfín lateral para minicargadoras",
    },
    carrierRange: "2.5–8.0 t / Skid Steer",
    hydraulicFlow: "45–90 L/min",
    maxPressure: "210 bar",
    weight: "360–510 kg",
    name: {
      en: "HT-Series Hydraulic Chain Trencher",
      de: "HT-Serie Hydraulik-Kettengrabenfräse",
      fr: "Trancheuse hydraulique à chaîne série HT",
      es: "Zanjadora hidráulica de cadena serie HT",
    },
    shortTitle: {
      en: "Hydraulic Trencher",
      de: "Grabenfräse",
      fr: "Trancheuse",
      es: "Zanjadora",
    },
    seoTitle: {
      en: "HT-Series Skid Steer & Excavator Trencher | 100Attach",
      de: "HT-Serie Hydraulik-Grabenfräse (150–300 mm) | 100Attach",
      fr: "Trancheuse hydraulique à chaîne série HT | 100Attach",
      es: "Zanjadora hidráulica de cadena serie HT | 100Attach",
    },
    seoDescription: {
      en: "Hydraulic chain trenchers cutting 150-300 mm trenches up to 1,200 mm deep for irrigation, fiber & drainage lines. Earth and carbide chains. Get a quote.",
      de: "Hydraulik-Grabenfräsen für 150–300 mm breite und 1.200 mm tiefe Gräben im Kabel- und Bewässerungsbau. Erd- & Hartmetallketten. Angebot anfordern.",
      fr: "Trancheuses hydrauliques ouvrant des tranchées de 150 à 300 mm jusqu’à 1 200 mm de profondeur pour fibre et irrigation. Demandez un devis.",
      es: "Zanjadoras hidráulicas de 150–300 mm de ancho y hasta 1200 mm de profundidad para fibra, riego y drenaje. Cadenas de tierra y carburo. Cotice aquí.",
    },
    summary: {
      en: "Clean-wall hydraulic chain trenchers with integrated side-discharge spoil auger for rapid installation of fiber, water, and irrigation lines.",
      de: "Sauber schneidende Kettengrabenfräsen mit seitlicher Räumschnecke für zügige Verlegung von Glasfaser-, Wasser- und Bewässerungsleitungen.",
      fr: "Trancheuses hydrauliques à bords nets avec vis d’évacuation latérale pour la pose rapide de fibre, eau et irrigation.",
      es: "Zanjadoras de corte limpio con sinfín lateral para instalación rápida de fibra óptica, tuberías de agua y riego.",
    },
    specs: [
      { label: { en: "Digging Depth", de: "Grabtiefe", fr: "Profondeur de tranchée", es: "Profundidad de zanja" }, value: "900 / 1,200 mm" },
      { label: { en: "Trench Width", de: "Grabenbreite", fr: "Largeur de tranchée", es: "Ancho de zanja" }, value: "150 / 200 / 250 / 300 mm" },
      { label: { en: "Chain Options", de: "Kettenoptionen", fr: "Types de chaîne", es: "Tipos de cadena" }, value: "Earth cup / 50-50 Combo / Full Tungsten Carbide" },
      { label: { en: "Hydraulic Flow", de: "Ölmenge", fr: "Débit requis", es: "Caudal hidráulico" }, value: "45 – 90 L/min" },
    ],
    features: {
      en: [
        "Manual or hydraulic side-shift frame allows trenching close to walls, curbs, and fences.",
        "High-torque planetary drive gearbox paired with spring-loaded boom tensioner.",
        "Detachable spoil auger deposits excavated material neatly along one edge for quick backfilling.",
      ],
      de: [
        "Mechanische oder hydraulische Seitenverschiebung für Gräben direkt an Mauern und Zäunen.",
        "Drehmomentstarkes Planetengetriebe mit federbelasteter Kettenspannung.",
        "Seitliche Räumschnecke legt das Aushubmaterial sauber neben dem Graben ab.",
      ],
      fr: [
        "Déport latéral mécanique ou hydraulique pour trancher au ras des murs et clôtures.",
        "Réducteur planétaire coupleux avec tendeur de chaîne à ressort.",
        "Vis sans fin déposant les déblais proprement en cordon latéral.",
      ],
      es: [
        "Desplazamiento lateral mecánico o hidráulico para zanjar junto a muros y vallas.",
        "Reductor planetario de alto par con tensor de cadena por resorte.",
        "Sinfín lateral que deposita el material excavado de forma ordenada.",
      ],
    },
    applications: {
      en: ["Fiber-optic and electrical ducting", "Agricultural irrigation lines", "Drainage & perimeter footings"],
      de: ["Glasfaser- und Stromkabelgräben", "Landwirtschaftliche Bewässerungsleitungen", "Drainage- und Streifenfundamente"],
      fr: ["Réseaux fibre optique et électriques", "Conduites d’irrigation agricole", "Drainage et fondations légères"],
      es: ["Canalización de fibra y electricidad", "Líneas de riego agrícola", "Drenajes y zanjas perimetrales"],
    },
    selectionChecklist: {
      en: ["Choose chain tooth style based on soil (earth vs. rocky/asphalt ground).", "Confirm trench width and target depth (900 mm vs. 1,200 mm)."],
      de: ["Wählen Sie die Kette nach Bodenart (Erd-, Kombi- oder Voll-Hartmetallkette).", "Bestätigen Sie Grabenbreite und Tiefe (900 oder 1.200 mm)."],
      fr: ["Sélectionnez la chaîne selon le terrain (terre, mixte ou carbure).", "Confirmez largeur et profondeur cible (900 ou 1 200 mm)."],
      es: ["Seleccione la cadena según el suelo (tierra, mixta o carburo).", "Confirme ancho y profundidad deseada (900 o 1200 mm)."],
    },
    internalLinks: {
      first: [{ slug: "hydraulic-breaker", anchor: { en: "Hydraulic Breaker MB-450", de: "Hydraulikhammer MB-450", fr: "Marteau hydraulique MB-450", es: "Martillo hidráulico MB-450" } }],
      second: [{ slug: "compactor-plate", anchor: { en: "Hydraulic Plate Compactor CP-350", de: "Hydraulik-Plattenverdichter CP-350", fr: "Plaque vibrante CP-350", es: "Placa vibradora CP-350" } }]
    }
  },
  {
    slug: "quick-coupler",
    sku: "QC-40D",
    category: "couplers",
    categoryMessageKey: "quickCoupler",
    featuredBlueOcean: false,
    image: "/images/quick-coupler.jpg",
    imageAlt: {
      en: "QC-40D dual-lock hydraulic quick coupler hitch for mini and compact excavators",
      de: "QC-40D hydraulischer Doppelverriegelungs-Schnellwechsler für Minibagger",
      fr: "Attache rapide hydraulique à double verrouillage QC-40D pour mini-pelles",
      es: "Enganche rápido hidráulico de doble bloqueo QC-40D para miniexcavadoras",
    },
    carrierRange: "1.5–12.0 t",
    hydraulicFlow: "10–25 L/min",
    maxPressure: "250 bar",
    weight: "32–145 kg",
    name: {
      en: "QC-Series Dual-Lock Hydraulic Quick Coupler",
      de: "QC-Serie Hydraulischer Sicherheits-Schnellwechsler",
      fr: "Attache rapide hydraulique double sécurité série QC",
      es: "Enganche rápido hidráulico doble seguridad serie QC",
    },
    shortTitle: {
      en: "Quick Coupler",
      de: "Schnellwechsler",
      fr: "Attache rapide",
      es: "Enganche rápido",
    },
    seoTitle: {
      en: "QC-Series Dual-Lock Excavator Quick Coupler | 100Attach",
      de: "QC-Serie Hydraulischer Schnellwechsler (1,5–12 t) | 100Attach",
      fr: "Attache rapide hydraulique double verrouillage | 100Attach",
      es: "Enganche rápido hidráulico doble bloqueo | 100Attach",
    },
    seoDescription: {
      en: "Dual-lock hydraulic quick couplers for 1.5-12t excavators. Mechanical backup safety lock, check valve cylinder, S-type and pin-grabber. Get a quote.",
      de: "Hydraulische Doppelverriegelungs-Schnellwechsler für 1,5–12-t-Bagger mit mechanischer Sicherung und Lasthalteventil. Jetzt Angebot anfordern.",
      fr: "Attaches rapides hydrauliques double verrouillage pour pelles 1,5–12 t avec sécurité mécanique et clapet piloté. Demandez un devis.",
      es: "Enganches rápidos hidráulicos de doble seguridad para excavadoras de 1,5–12 t con bloqueo mecánico y válvula de retención. Solicite cotización.",
    },
    summary: {
      en: "Cab-controlled dual-lock hydraulic quick hitches enabling fast, safe transitions between buckets, breakers, grapples, and augers.",
      de: "Aus der Kabine bedienbare Doppelverriegelungs-Schnellwechsler für sicheren Werkzeugwechsel zwischen Löffel, Hammer, Greifer und Bohrer.",
      fr: "Attaches rapides hydrauliques commandées en cabine assurant des changements rapides et sécurisés entre godets, BRH et grappins.",
      es: "Enganches rápidos hidráulicos accionados desde cabina para cambiar de forma segura entre cazos, martillos, pinzas y ahoyadores.",
    },
    specs: [
      { label: { en: "Carrier Class", de: "Trägerklasse", fr: "Porteur", es: "Portador" }, value: "1.5 – 12.0 t" },
      { label: { en: "Locking System", de: "Verriegelung", fr: "Verrouillage", es: "Sistema de bloqueo" }, value: "Hydraulic cylinder + mechanical safety lock + check valve" },
      { label: { en: "Standards Available", de: "Systemstandards", fr: "Standards disponibles", es: "Estándares disponibles" }, value: "Pin-grabber / S30 / S40 / S45 / S50" },
      { label: { en: "Body Material", de: "Werkstoff", fr: "Matériau", es: "Material" }, value: "Q355B / NM400 wear-reinforced hooks" },
    ],
    features: {
      en: [
        "Independent front safety hook retains attachment even if hydraulic hose pressure is lost.",
        "Supplied with cab switch harness, solenoid valve, hydraulic lines, and hardened mounting pins.",
        "Integrated certified-style lifting eye geometry engineered for balanced load rigging.",
      ],
      de: [
        "Unabhängige Front-Sicherungsklaue hält das Anbaugerät auch bei Schlauchbruch sicher fest.",
        "Komplett geliefert mit Kabinenschalter, Magnetventil, Schläuchen und gehärteten Bolzen.",
        "Integrierte Lasthaken-Aufnahme für sicheres Heben gemäß Trägergeräte-Traglast.",
      ],
      fr: [
        "Crochet de sécurité frontal indépendant maintenant l’outil en cas de rupture de flexible.",
        "Livré complet avec interrupteur cabine, électrovanne, flexibles et axes traités.",
        "Anneau de levage intégré conçu pour les manutentions équilibrées sur chantier.",
      ],
      es: [
        "Gancho de seguridad frontal independiente que retiene el implemento incluso sin presión hidráulica.",
        "Suministrado con interruptor de cabina, electroválvula, mangueras y bulones templados.",
        "Anilla de elevación integrada para maniobras controladas en obra.",
      ],
    },
    applications: {
      en: ["Multi-attachment daily utility crews", "Rental fleet standardization", "Fast bucket-to-breaker switching"],
      de: ["Täglicher Werkzeugwechsel im Tiefbau", "Standardisierung von Mietparks", "Schneller Wechsel Löffel/Hydraulikhammer"],
      fr: ["Équipes VRD multi-équipements", "Standardisation de parcs de location", "Passage rapide godet / BRH"],
      es: ["Cuadrillas urbanas multi-implemento", "Estandarización de flotas de alquiler", "Cambio rápido entre cazo y martillo"],
    },
    selectionChecklist: {
      en: ["Share machine pin diameter, dipper ear width, and pin-to-pin center distance.", "Specify 12V or 24V cab electrical system for the solenoid kit."],
      de: ["Geben Sie Bolzendurchmesser, Stielbreite und Bolzenabstand an.", "Nennen Sie die Bordspannung (12 V oder 24 V) für den Ventilsatz."],
      fr: ["Indiquez diamètre d’axes, largeur de balancier et entraxe.", "Précisez la tension cabine (12 V ou 24 V) pour l’électrovanne."],
      es: ["Envíe diámetro de bulones, ancho de brazo y distancia entre centros.", "Indique voltaje de cabina (12 V o 24 V) para la electroválvula."],
    },
    internalLinks: {
      first: [{ slug: "hydraulic-breaker", anchor: { en: "Hydraulic Breaker MB-450", de: "Hydraulikhammer MB-450", fr: "Marteau hydraulique MB-450", es: "Martillo hidráulico MB-450" } }],
      second: [{ slug: "trencher", anchor: { en: "Trencher HT-1200", de: "Grabenfräse HT-1200", fr: "Trancheuse HT-1200", es: "Zanjadora HT-1200" } }]
    }
  },
  {
    slug: "ripper",
    sku: "ER-400",
    category: "rippers",
    categoryMessageKey: "ripper",
    featuredBlueOcean: false,
    image: "/images/excavator-ripper.jpg",
    imageAlt: {
      en: "ER-400 heavy duty wear-resistant steel single shank excavator ripper tooth attachment",
      de: "ER-400 hochfester Einzel-Reißzahn aus Verschleißstahl für Kompakt- und Minibagger",
      fr: "Dent de déroctage renforcée ER-400 en acier anti-abrasion pour mini-pelles",
      es: "Ripper reforzado de un diente ER-400 en acero antidesgaste para miniexcavadoras",
    },
    carrierRange: "1.5–12.0 t",
    hydraulicFlow: "Mechanical (No Aux Required)",
    maxPressure: "N/A",
    weight: "48–240 kg",
    name: {
      en: "ER-Series Heavy-Duty Excavator Ripper",
      de: "ER-Serie Schwerlast-Reißzahn für Bagger",
      fr: "Dent de déroctage renforcée série ER",
      es: "Ripper reforzado para excavadora serie ER",
    },
    shortTitle: {
      en: "Heavy-Duty Ripper",
      de: "Reißzahn",
      fr: "Dent de déroctage",
      es: "Ripper de excavadora",
    },
    seoTitle: {
      en: "ER-Series Hardox Excavator Ripper Tooth | 100Attach",
      de: "ER-Serie Hardox-Reißzahn für 1,5–12-t-Bagger | 100Attach",
      fr: "Dent de déroctage Hardox série ER | 100Attach",
      es: "Ripper reforzado Hardox serie ER | 100Attach",
    },
    seoDescription: {
      en: "Heavy-duty excavator ripper teeth for 1.5-12t machines. NM400/Hardox curved shank, replaceable forged tooth tip, gusseted ear plates. Request a quote.",
      de: "Schwerlast-Reißzähne für 1,5–12-t-Bagger aus NM400/Hardox-Stahl mit wechselbarer geschmiedeter Zahnspitze und verstärkter Aufnahme. Angebot anfordern.",
      fr: "Dents de déroctage pour pelles 1,5–12 t : corps acier NM400/Hardox, pointe forgée remplaçable et platine renforcée. Demandez un devis.",
      es: "Rippers reforzados para excavadoras de 1,5–12 t en acero NM400/Hardox con punta forjada reemplazable y cabezal reforzado. Solicite cotización.",
    },
    summary: {
      en: "High-penetration single-shank mechanical rippers engineered to break frozen ground, compacted shale, tree roots, and asphalt before bucket excavation.",
      de: "Mechanische Einzel-Reißzähne mit hoher Eindringkraft zum Lösen von Frostboden, Schiefer, Wurzelstöcken und Asphalt vor dem Löffelaushub.",
      fr: "Dents de déroctage mécaniques à forte pénétration pour dessoucher, casser sols gelés, schistes et enrobés avant terrassement.",
      es: "Rippers mecánicos de alta penetración para fracturar suelo helado, pizarra compacta, raíces y asfalto antes de excavar.",
    },
    specs: [
      { label: { en: "Carrier Class", de: "Trägerklasse", fr: "Porteur", es: "Portador" }, value: "1.5 – 12.0 t" },
      { label: { en: "Shank Plate Thickness", de: "Zahnstiel-Stärke", fr: "Épaisseur de corps", es: "Espesor del vástago" }, value: "30 – 60 mm NM400 / Hardox 400" },
      { label: { en: "Replaceable Tip", de: "Wechselspitze", fr: "Pointe d’usure", es: "Punta reemplazable" }, value: "Forged CAT J-series / Esco style tip" },
      { label: { en: "Coupler Fit", de: "Aufnahme", fr: "Interface", es: "Acople" }, value: "Pin-on / S30 / S40 / S45 / MS03" },
    ],
    features: {
      en: [
        "Double-gusseted shank throat and welded shank protector resist bending under full crowd force.",
        "Standard industry pin-retained forged tooth tip enables 5-minute field replacement.",
        "Zero hydraulic lines required—ideal companion tool for quick-coupler fleets.",
      ],
      de: [
        "Doppelt versteifter Zahnhals und Schaftschutz widerstehen maximaler Reißkraft.",
        "Standardisierte geschmiedete Steckzahnspitze für schnellen Wechsel auf der Baustelle.",
        "Kein Hydraulikanschluss erforderlich – sofort einsatzbereit am Schnellwechsler.",
      ],
      fr: [
        "Corps doublé par goussets et protecteur de dent résistant à l’effort maximal de cavage.",
        "Pointe forgée standard à clavette remplaçable en quelques minutes sur chantier.",
        "Aucun raccordement hydraulique requis : outil complémentaire idéal sur attache rapide.",
      ],
      es: [
        "Cuello doblemente reforzado y protector frontal resistentes a la máxima fuerza de arranque.",
        "Punta forjada estándar con pasador para reemplazo rápido en obra.",
        "Sin líneas hidráulicas: herramienta ideal para flotas con enganche rápido.",
      ],
    },
    applications: {
      en: ["Tree stump & root extraction", "Frozen earth & shale ripping", "Asphalt & rocky trench pre-loosening"],
      de: ["Wurzelstockrodung im GaLaBau", "Aufreißen von Frost- und Schieferböden", "Vorlockern felsiger Leitungsgräben"],
      fr: ["Dessouchage et arrachage de racines", "Décompactage de sols gelés ou schisteux", "Pré-ouverture de tranchées rocheuses"],
      es: ["Extracción de tocones y raíces", "Rotura de terrenos helados o pizarra", "Pre-afloje de zanjas rocosas"],
    },
    selectionChecklist: {
      en: ["Match ripper weight class to carrier breakout force.", "Confirm quick-coupler standard or pin dimensions."],
      de: ["Wählen Sie die Baugröße passend zur Reißkraft Ihres Baggers.", "Bestätigen Sie Wechslersystem oder Bolzenmaße."],
      fr: ["Adaptez la taille du ripper à l’effort d’arrachement du porteur.", "Précisez le standard d’attache rapide ou les cotes d’axes."],
      es: ["Ajuste el tamaño al esfuerzo de arranque de su excavadora.", "Confirme el estándar de enganche o medidas de bulones."],
    },
    internalLinks: {
      first: [{ slug: "compactor-plate", anchor: { en: "Hydraulic Plate Compactor CP-350", de: "Hydraulik-Plattenverdichter CP-350", fr: "Plaque vibrante CP-350", es: "Placa vibradora CP-350" } }],
      second: [{ slug: "hydraulic-breaker", anchor: { en: "Hydraulic Breaker MB-450", de: "Hydraulikhammer MB-450", fr: "Marteau hydraulique MB-450", es: "Martillo hidráulico MB-450" } }]
    }
  },
  {
    slug: "compactor-plate",
    sku: "CP-350",
    category: "compactors",
    categoryMessageKey: "compactorPlate",
    featuredBlueOcean: false,
    image: "/images/compactor-plate.jpg",
    imageAlt: {
      en: "CP-350 hydraulic vibratory plate compactor attachment mounted on a compact excavator",
      de: "CP-350 hydraulischer Anbauverdichter für Minibagger und Kompaktbagger",
      fr: "Plaque vibrante hydraulique CP-350 pour mini-pelles et pelles compactes",
      es: "Placa compactadora vibratoria hidráulica CP-350 para excavadoras compactas",
    },
    carrierRange: "2.0–10.0 t",
    hydraulicFlow: "35–85 L/min",
    maxPressure: "160 bar",
    weight: "190–460 kg",
    name: {
      en: "CP-Series Hydraulic Vibratory Compactor Plate",
      de: "CP-Serie Hydraulischer Anbauverdichter",
      fr: "Plaque vibrante hydraulique série CP",
      es: "Placa compactadora hidráulica serie CP",
    },
    shortTitle: {
      en: "Compactor Plate",
      de: "Anbauverdichter",
      fr: "Plaque vibrante",
      es: "Placa compactadora",
    },
    seoTitle: {
      en: "CP-Series Excavator Hydraulic Plate Compactor | 100Attach",
      de: "CP-Serie Hydraulischer Bagger-Anbauverdichter | 100Attach",
      fr: "Plaque vibrante hydraulique série CP | 100Attach",
      es: "Placa compactadora hidráulica serie CP | 100Attach",
    },
    seoDescription: {
      en: "Hydraulic vibratory plate compactors for 2-10t excavators. 20-38 kN impulse force, elastomer isolators, trench-safe compaction from cab. Get a quote.",
      de: "Hydraulische Anbauverdichter für 2–10-t-Bagger: 20–38 kN Zentrifugalkraft, Elastomerdämpfer, sichere Grabenverdichtung ohne Personal im Graben.",
      fr: "Plaques vibrantes hydrauliques pour pelles 2–10 t : force centrifuge 20–38 kN, silentblocs renforcés et compactage sécurisé en tranchée.",
      es: "Placas compactadoras hidráulicas para excavadoras de 2–10 t: 20–38 kN de fuerza centrífuga y compactación segura sin operarios en zanja.",
    },
    summary: {
      en: "Excavator-mounted hydraulic plate compactors delivering 20–38 kN centrifugal compaction force in narrow trenches and on steep embankments.",
      de: "Bagger-Anbauverdichter mit 20–38 kN Zentrifugalkraft für sichere Verdichtung in tiefen Rohrgräben und an steilen Böschungen.",
      fr: "Plaques vibrantes montées sur pelle délivrant 20 à 38 kN de force centrifuge en tranchées étroites et sur talus.",
      es: "Placas vibrantes para excavadora con fuerza centrífuga de 20 a 38 kN para zanjas profundas y taludes inclinados.",
    },
    specs: [
      { label: { en: "Carrier Class", de: "Trägerklasse", fr: "Porteur", es: "Portador" }, value: "2.0 – 10.0 t" },
      { label: { en: "Impulse Force", de: "Zentrifugalkraft", fr: "Force centrifuge", es: "Fuerza centrífuga" }, value: "20 – 38 kN" },
      { label: { en: "Vibration Frequency", de: "Vibrationsfrequenz", fr: "Fréquence de vibration", es: "Frecuencia de vibración" }, value: "2,000 – 2,200 vpm" },
      { label: { en: "Base Plate Size", de: "Grundplatte", fr: "Semelle de compactage", es: "Placa base" }, value: "450 x 720 mm to 600 x 950 mm" },
    ],
    features: {
      en: [
        "Eliminates the need for workers inside deep utility trenches during backfill compaction.",
        "Four angled heavy-duty rubber vibration mounts isolate the excavator stick from resonance.",
        "Oil-bath eccentric bearing housing and integrated flow/pressure protection valve.",
      ],
      de: [
        "Kein Aufenthalt von Mitarbeitern in tiefen Rohrgräben während der Verdichtung erforderlich.",
        "Vier groß dimensionierte Gummipuffer entkoppeln den Baggerstiel wirksam von Vibrationen.",
        "Ölbad-geschmiertes Unwuchtlager mit integriertem Mengen- und Druckbegrenzungsventil.",
      ],
      fr: [
        "Évite la présence d’opérateurs au fond des tranchées profondes lors du compactage.",
        "Quatre plots élastomères inclinés isolant efficacement le balancier des vibrations.",
        "Palier excentrique lubrifié en bain d’huile et limiteur de débit/pression intégré.",
      ],
      es: [
        "Evita el ingreso de operarios en zanjas profundas durante la compactación de relleno.",
        "Cuatro amortiguadores elastoméricos inclinados que protegen el brazo contra vibraciones.",
        "Excéntrica lubricada en baño de aceite con válvula reguladora de caudal y presión.",
      ],
    },
    applications: {
      en: ["Utility trench backfill compaction", "Steep embankment stabilization", "Post and sheet-pile driving"],
      de: ["Verdichtung von Leitungsgräben", "Böschungs- und Bankettverdichtung", "Eintreiben von Pfählen und Spundbohlen"],
      fr: ["Compactage de remblais de tranchées", "Stabilisation de talus pentus", "Battage léger de pieux"],
      es: ["Compactación de rellenos en zanjas", "Estabilización de taludes", "Hincado ligero de postes"],
    },
    selectionChecklist: {
      en: ["Match base plate width to your minimum trench width.", "Confirm flow control setting so motor RPM stays inside the 2,000–2,200 vpm band."],
      de: ["Stimmen Sie die Plattenbreite auf Ihre minimale Grabenbreite ab.", "Prüfen Sie den Öldurchfluss für optimale 2.000–2.200 U/min."],
      fr: ["Adaptez la largeur de semelle à votre largeur minimale de tranchée.", "Vérifiez le réglage de débit pour rester dans la plage 2 000–2 200 tr/min."],
      es: ["Ajuste el ancho de la placa al ancho mínimo de zanja.", "Verifique el caudal para operar en el rango de 2000–2200 vpm."],
    },
    internalLinks: {
      first: [{ slug: "hydraulic-breaker", anchor: { en: "Hydraulic Breaker MB-450", de: "Hydraulikhammer MB-450", fr: "Marteau hydraulique MB-450", es: "Martillo hidráulico MB-450" } }],
      second: [{ slug: "trencher", anchor: { en: "Trencher HT-1200", de: "Grabenfräse HT-1200", fr: "Trancheuse HT-1200", es: "Zanjadora HT-1200" } }]
    }
  },
];

/**
 * 根据 slug 查找属具详情
 */
export function getAttachmentBySlug(slug: string): AttachmentProduct | undefined {
  return attachmentsCatalog.find((item) => item.slug === slug);
}

/**
 * 获取蓝海主打 SKU 列表
 */
export function getBlueOceanAttachments(): AttachmentProduct[] {
  return attachmentsCatalog.filter((item) => item.featuredBlueOcean);
}
