/**
 * 100Attach Phase B：非产品/非行业内容页的首段、次段产品内链文案（2027-01-02）
 *
 * 适用范围（每语种 7 页 × 4 语种 = 28 URL）：
 *  - /attachments/（列表页，仅次段需补链；首段已有 tr-30 链接）
 *  - /solutions/、/about/、/contact/、/privacy-policy/、/terms-of-service/、/rfq/
 *
 * 规则：
 *  - 只新增句子，不改写原有正文
 *  - 链接目标一律 `/${locale}/attachments/<slug>/`（真实产品页）
 *  - 锚文本含产品词 + 型号，按语种本地化
 *  - 定向补齐弱入链产品：ripper / brush-cutter / quick-coupler / earth-auger /
 *    compactor-plate / grapple / trencher（每语种各 +1 条首段或次段入链）
 */

import type { Locale } from "@/i18n/routing";

export type PhaseBSentence = {
  slug: string;
  /** 链接前的文字（不含结尾空格，渲染时自动补一个空格） */
  before: Record<Locale, string>;
  /** 链接后的文字（以空格或标点开头） */
  after: Record<Locale, string>;
};

export type PhaseBPageLinks = {
  first?: PhaseBSentence;
  second: PhaseBSentence;
};

/** 弱入链产品的本地化锚文本（含型号；quick-coupler 真实 SKU 为 QC-40D） */
export const phaseBAnchors: Record<string, Record<Locale, string>> = {
  "quick-coupler": {
    en: "Quick Coupler QC-40D",
    de: "Schnellwechsler QC-40D",
    fr: "Attache rapide QC-40D",
    es: "Acople rápido QC-40D",
  },
  trencher: {
    en: "Trencher HT-1200",
    de: "Grabenfräse HT-1200",
    fr: "Trancheuse HT-1200",
    es: "Zanjadora HT-1200",
  },
  ripper: {
    en: "High-Penetration Ripper ER-400",
    de: "Reißzahn ER-400",
    fr: "Décompacteur ER-400",
    es: "Ripper de alta penetración ER-400",
  },
  "earth-auger": {
    en: "Planetary Hydraulic Auger EA-4500",
    de: "Planeten-Bohrantrieb EA-4500",
    fr: "Foreuse planétaire EA-4500",
    es: "Ahoyador planetario EA-4500",
  },
  "compactor-plate": {
    en: "Hydraulic Plate Compactor CP-350",
    de: "Plattenverdichter CP-350",
    fr: "Plaque vibrante CP-350",
    es: "Placa vibradora CP-350",
  },
  "brush-cutter": {
    en: "Reinforced Brush Cutter BC-1200",
    de: "Freischneider BC-1200",
    fr: "Débroussailleuse BC-1200",
    es: "Desbrozadora BC-1200",
  },
  grapple: {
    en: "Rotating Demolition & Timber Grapple RG-360",
    de: "Drehgreifer RG-360",
    fr: "Grappin tournant RG-360",
    es: "Pinza giratoria RG-360",
  },
};

export const phaseBLinks: Record<
  | "attachments"
  | "solutions"
  | "about"
  | "contact"
  | "privacy-policy"
  | "terms-of-service"
  | "rfq",
  PhaseBPageLinks
> = {
  // 列表页：首段已含 tr-30 链接，仅补次段 → trencher
  attachments: {
    second: {
      slug: "trencher",
      before: {
        en: "For trenching and cable-laying crews, compare the",
        de: "Für Tiefbau- und Kabelteams vergleichen Sie die",
        fr: "Pour les équipes de tranchées et de pose de câbles, comparez la",
        es: "Para cuadrillas de zanjas y tendido de cables, compare la",
      },
      after: {
        en: " in the specialty lineup below.",
        de: " in der Spezialserie weiter unten.",
        fr: " dans la gamme spécialisée ci-dessous.",
        es: " en la línea especializada de abajo.",
      },
    },
  },
  // 解决方案页：首段 → quick-coupler，次段 → brush-cutter
  solutions: {
    first: {
      slug: "quick-coupler",
      before: {
        en: "Start by confirming the hitch interface with the",
        de: "Prüfen Sie zuerst die Aufnahme mit dem",
        fr: "Vérifiez d’abord l’interface avec l’",
        es: "Empiece por confirmar la interfaz con el",
      },
      after: {
        en: " before sizing flow and pressure.",
        de: ", bevor Sie Ölmenge und Druck auslegen.",
        fr: " avant de dimensionner débit et pression.",
        es: " antes de dimensionar caudal y presión.",
      },
    },
    second: {
      slug: "brush-cutter",
      before: {
        en: "For right-of-way and overgrowth clearing alongside a tiltrotator, review the",
        de: "Für Trassen- und Wildwuchsarbeiten neben einem Tiltrotator prüfen Sie den",
        fr: "Pour l’entretien des emprises et des friches en complément d’un tiltrotateur, consultez la",
        es: "Para despeje de servidumbres y maleza junto a un tiltrotator, consulte la",
      },
      after: {
        en: " and its carrier requirements.",
        de: " mit seinen Trägeranforderungen.",
        fr: " et ses exigences porteur.",
        es: " y sus requisitos de portador.",
      },
    },
  },
  // 关于页：首段 → ripper，次段 → compactor-plate
  about: {
    first: {
      slug: "ripper",
      before: {
        en: "Wear-resistant steel fabrication is applied to high-wear tools such as the",
        de: "Verschleißfester Stahl kommt bei Hochverschleißwerkzeugen wie dem",
        fr: "Les aciers anti-abrasion sont appliqués aux outils très sollicités comme le",
        es: "El acero antidesgaste se aplica en herramientas de alto desgaste como el",
      },
      after: {
        en: ".",
        de: " zum Einsatz.",
        fr: ".",
        es: ".",
      },
    },
    second: {
      slug: "compactor-plate",
      before: {
        en: "Every hydraulic circuit is bench-tested before export, including the vibration circuit of the",
        de: "Jeder Hydraulikkreis wird vor dem Export auf dem Prüfstand getestet, auch beim",
        fr: "Chaque circuit hydraulique est testé sur banc avant export, y compris le circuit de vibration de la",
        es: "Cada circuito hidráulico se prueba en banco antes de exportar, incluido el circuito de vibración de la",
      },
      after: {
        en: ".",
        de: ".",
        fr: ".",
        es: ".",
      },
    },
  },
  // 联系页：首段 → earth-auger，次段 → grapple
  contact: {
    first: {
      slug: "earth-auger",
      before: {
        en: "Include your carrier pin dimensions and auxiliary flow when requesting a quote for an attachment such as the",
        de: "Nennen Sie Bolzenmaße und Zusatzölmenge, wenn Sie ein Angebot für ein Anbaugerät wie den",
        fr: "Indiquez les cotes d’axes et le débit auxiliaire lorsque vous demandez un devis pour un accessoire tel que la",
        es: "Indique las medidas de bulones y el caudal auxiliar al solicitar cotización de un implemento como el",
      },
      after: {
        en: ".",
        de: " anfordern.",
        fr: ".",
        es: ".",
      },
    },
    second: {
      slug: "grapple",
      before: {
        en: "We answer flow, pressure, and mounting questions for every product line, including the",
        de: "Wir beantworten Fragen zu Ölmenge, Druck und Aufnahme für alle Produktlinien, auch zum",
        fr: "Nous répondons aux questions de débit, de pression et d’attache pour toute la gamme, y compris le",
        es: "Respondemos dudas de caudal, presión y montaje de toda la gama, incluida la",
      },
      after: {
        en: ".",
        de: ".",
        fr: ".",
        es: ".",
      },
    },
  },
  // 隐私政策：第 1 段 → trencher，第 2 段 → quick-coupler
  "privacy-policy": {
    first: {
      slug: "trencher",
      before: {
        en: "Published product specifications, for example for the",
        de: "Veröffentlichte Produktspezifikationen, etwa für die",
        fr: "Les spécifications publiées, par exemple pour la",
        es: "Las especificaciones publicadas, por ejemplo de la",
      },
      after: {
        en: ", are available on the corresponding product page.",
        de: ", finden Sie auf der jeweiligen Produktseite.",
        fr: ", figurent sur sa page produit.",
        es: ", están disponibles en su página de producto.",
      },
    },
    second: {
      slug: "quick-coupler",
      before: {
        en: "Compatibility checks may reference public technical data such as the working pressure and flow range of the",
        de: "Kompatibilitätsprüfungen können auf öffentliche technische Daten wie Betriebsdruck und Ölmenge zurückgreifen, etwa beim",
        fr: "Les vérifications de compatibilité peuvent s’appuyer sur des données techniques publiques comme la pression de service et le débit de l’",
        es: "Las comprobaciones de compatibilidad pueden apoyarse en datos técnicos públicos como la presión de trabajo y el caudal del",
      },
      after: {
        en: ".",
        de: ".",
        fr: ".",
        es: ".",
      },
    },
  },
  // 服务条款：第 1 段 → compactor-plate，第 2 段 → ripper
  "terms-of-service": {
    first: {
      slug: "compactor-plate",
      before: {
        en: "Published values for models such as the",
        de: "Veröffentlichte Werte für Modelle wie den",
        fr: "Les valeurs publiées pour des modèles tels que la",
        es: "Los valores publicados para modelos como la",
      },
      after: {
        en: " are listed on each product page.",
        de: " finden Sie auf der jeweiligen Produktseite.",
        fr: " figurent sur chaque page produit.",
        es: " aparecen en cada página de producto.",
      },
    },
    second: {
      slug: "ripper",
      before: {
        en: "Check the published carrier range and hydraulic flow of tools such as the",
        de: "Gleichen Sie den veröffentlichten Trägerbereich und Ölbedarf von Werkzeugen wie dem",
        fr: "Vérifiez la plage porteur et le débit hydraulique publiés d’outils tels que le",
        es: "Compruebe el rango de portador y el caudal hidráulico publicados de herramientas como el",
      },
      after: {
        en: " against your machine before ordering.",
        de: " vor der Bestellung mit Ihrem Trägergerät ab.",
        fr: " par rapport à votre machine avant commande.",
        es: " frente a su máquina antes de pedir.",
      },
    },
  },
  // RFQ 页：首段 → brush-cutter，次段 → earth-auger
  rfq: {
    first: {
      slug: "brush-cutter",
      before: {
        en: "Use this form to request a matched quote for any hydraulic attachment, including the",
        de: "Nutzen Sie dieses Formular für ein abgestimmtes Angebot zu jedem hydraulischen Anbaugerät, auch für den",
        fr: "Utilisez ce formulaire pour demander un devis adapté à tout accessoire hydraulique, y compris la",
        es: "Utilice este formulario para solicitar una cotización ajustada de cualquier implemento hidráulico, incluida la",
      },
      after: {
        en: ".",
        de: ".",
        fr: ".",
        es: ".",
      },
    },
    second: {
      slug: "earth-auger",
      before: {
        en: "Include your carrier model and auxiliary flow so we can confirm compatibility, for instance with the",
        de: "Nennen Sie Trägergerät und Zusatzölmenge, damit wir die Kompatibilität prüfen können, etwa für den",
        fr: "Indiquez votre porteur et le débit auxiliaire pour que nous validions la compatibilité, par exemple avec la",
        es: "Indique el portador y el caudal auxiliar para confirmar la compatibilidad, por ejemplo con el",
      },
      after: {
        en: ".",
        de: ".",
        fr: ".",
        es: ".",
      },
    },
  },
};
