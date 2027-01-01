import type { Locale } from "@/i18n/routing";
import type { LocalizedText } from "./catalog";

export interface IndustryProfile {
  slug: string;
  messageKey: string;
  image: string;
  imageAlt: LocalizedText;
  title: LocalizedText;
  seoTitle: LocalizedText;
  seoDescription: LocalizedText;
  summary: LocalizedText;
  challenges: Record<Locale, string[]>;
  recommendedSlugs: string[];
  internalLinks: {
    first: Array<{ slug: string; anchor: Record<Locale, string> }>;
    second: Array<{ slug: string; anchor: Record<Locale, string> }>;
  };
}

export const industriesData: IndustryProfile[] = [
  {
    slug: "construction",
    messageKey: "construction",
    image: "/images/industry-demolition-construction.jpg",
    imageAlt: {
      en: "Compact excavator performing utility trenching and civil construction with hydraulic attachments",
      de: "Kompaktbagger beim Leitungs- und Tiefbau mit hydraulischen Anbaugeräten",
      fr: "Mini-pelle effectuant des travaux de tranchée VRD avec accessoires hydrauliques",
      es: "Miniexcavadora ejecutando zanjas de obra civil con implementos hidráulicos",
    }
  internalLinks: {
    first: [productLink("tr-30-mini-excavator-tiltrotator", { en: "TR-30 Mini Excavator Hydraulic Tiltrotator (1.8–4.0 t)", de: "TR-30 Minibagger-Hydraulikschwenkvorrichtung (1,8–4,0 t)", fr: "Tiltrotateur hydraulique TR-30 (1,8–4,0 t)", es: "Tiltrotador hidráulico TR-30 (1,8–4,0 t)" })],
    second: [productLink("trencher", { en: "Trencher HT-1200", de: "Grabenfräse HT-1200", fr: "Trancheuse HT-1200", es: "Zanjadora HT-1200" })],
  },,
,
    title: {
      en: "Utility & Civil Construction",
      de: "Tief- & Leitungsbau",
      fr: "VRD & Génie civil",
      es: "Obra civil y canalización",
    },
    seoTitle: {
      en: "Utility & Civil Construction Attachments | 100Attach",
      de: "Bagger-Anbaugeräte für Tief- & Leitungsbau | 100Attach",
      fr: "Accessoires hydrauliques VRD & Génie civil | 100Attach",
      es: "Implementos hidráulicos para obra civil | 100Attach",
    },
    seoDescription: {
      en: "Hydraulic tiltrotators, trenchers, compactors, and dual-lock couplers engineered for urban utility contractors running 1.8-8t mini excavators.",
      de: "Hydraulik-Tiltrotatoren, Grabenfräsen, Anbauverdichter und Schnellwechsler für Tief- und Leitungsbaubetriebe mit 1,8–8-t-Baggern.",
      fr: "Tiltrotateurs, trancheuses, plaques vibrantes et attaches rapides conçus pour les chantiers VRD sur mini-pelles de 1,8 à 8 tonnes.",
      es: "Tiltrotators, zanjadoras, compactadores y enganches rápidos para contratistas de obra civil con excavadoras de 1,8 a 8 toneladas.",
    },
    summary: {
      en: "Urban utility trenches demand precision digging around existing conduits, rapid tool swaps, and safe remote backfill compaction without sending crews into deep cuts.",
      de: "Innerstädtischer Leitungsbau erfordert präzises Arbeiten an bestehenden Versorgungsleitungen, schnellen Werkzeugwechsel und sichere Grabenverdichtung.",
      fr: "Les chantiers VRD urbains exigent un terrassement précis près des réseaux existants, des changements d’outils rapides et un compactage sécurisé.",
      es: "Las zanjas urbanas exigen excavación precisa junto a conducciones existentes, cambios ágiles de herramienta y compactación segura desde cabina.",
    },
    challenges: {
      en: [
        "Excavating around crossing utilities without repositioning the carrier in narrow lanes.",
        "Switching quickly between asphalt breaking, trenching, and trench compaction.",
        "Minimizing spoil volume and road restoration costs on municipal projects.",
      ],
      de: [
        "Präzises Freilegen kreuzender Leitungen ohne ständiges Umsetzen in engen Straßen.",
        "Schneller Wechsel zwischen Asphaltaufbruch, Grabenfräsen und Verdichten.",
        "Geringe Aushubmengen und reduzierte Wiederherstellungskosten im Straßenraum.",
      ],
      fr: [
        "Terrasser autour des réseaux croisés sans manœuvrer le porteur en rue étroite.",
        "Alterner rapidement entre BRH, trancheuse et plaque vibrante sur une même journée.",
        "Réduire le volume de déblais et les coûts de réfection de chaussée.",
      ],
      es: [
        "Excavar junto a servicios cruzados sin recolocar la máquina en calles estrechas.",
        "Cambiar con agilidad entre martillo, zanjadora y placa compactadora.",
        "Reducir el volumen de escombro y el coste de reposición del pavimento.",
      ],
    },
    recommendedSlugs: [
      "tr-30-mini-excavator-tiltrotator",
      "tr-60-compact-excavator-tiltrotator",
      "trencher",
      "compactor-plate",
      "quick-coupler",
    ],
    internalLinks: {
      first: [{ slug: "tr-30-mini-excavator-tiltrotator", anchor: { en: "TR-30 Mini Excavator Hydraulic Tiltrotator (1.8–4.0 t)", de: "TR-30 Minibagger-Hydraulikschwenkvorrichtung (1,8–4,0 t)", fr: "Tiltrotateur hydraulique TR-30 pour mini-pelles (1,8–4,0 t)", es: "Tiltrotador hidráulico TR-30 para miniexcavadoras (1,8–4,0 t)" } }],
      second: [{ slug: "trencher", anchor: { en: "Trencher HT-1200", de: "Grabenfräse HT-1200", fr: "Trancheuse HT-1200", es: "Zanjadora HT-1200" } }]
    }
  },
  {
    slug: "forestry",
    messageKey: "forestry",
    image: "/images/industry-forestry-mulching.jpg",
    imageAlt: {
      en: "High-flow skid steer forestry mulcher clearing dense brush and woodland right-of-way",
      de: "High-Flow-Kompaktlader-Forstmulcher bei der Trassen- und Gehölzpflege",
      fr: "Broyeur forestier sur chargeuse compacte débroussaillant une emprise boisée",
      es: "Trituradora forestal para minicargadora despejando matorral y arbolado denso",
    }
  internalLinks: {
    first: [productLink("fm-1500-skid-steer-forestry-mulcher", { en: "FM-1500 Skid Steer Forestry Mulcher", de: "FM-1500 Forstmulcher für Radlader", fr: "Broyeur forestier FM-1500", es: "Mulchador forestal FM-1500" })],
    second: [productLink("grapple", { en: "Rotating Demolition & Timber Grapple RG-360", de: "Drehgreifer RG-360", fr: "Grappin tournant RG-360", es: "Pinza giratoria RG-360" })],
  },,
,
    title: {
      en: "Forestry & Right-of-Way Clearing",
      de: "Forst- & Trassenpflege",
      fr: "Forêt & Débroussaillage",
      es: "Silvicultura y desbroce",
    },
    seoTitle: {
      en: "Forestry Mulcher & Land Clearing Attachments | 100Attach",
      de: "Forstmulcher & Holzgreifer für Forstbetriebe | 100Attach",
      fr: "Broyeurs forestiers & grappins bois | 100Attach",
      es: "Trituradoras forestales y pinzas de madera | 100Attach",
    },
    seoDescription: {
      en: "High-flow skid steer forestry mulchers, rotary brush cutters, and 360-deg timber grapples built for wildfire breaks, utility corridors, and lot clearing.",
      de: "High-Flow-Forstmulcher, Kreiselmulcher und 360°-Holzgreifer für Brandschutzschneisen, Leitungstrassen und professionelle Flächenräumung.",
      fr: "Broyeurs forestiers haut débit, débroussailleuses et grappins rotatifs pour pare-feux, lignes électriques et défrichage de parcelles.",
      es: "Trituradoras forestales de alto caudal, desbrozadoras y pinzas giratorias para cortafuegos, líneas eléctricas y limpieza de fincas.",
    },
    summary: {
      en: "Clear dense hardwood brush, reclaim overgrown parcels, and maintain pipeline or utility rights-of-way in a single pass with carbide-tooth mulchers and rotating log grapples.",
      de: "Mulchen Sie dichtes Gehölz, rekultivieren Sie verbuschte Flächen und pflegen Sie Leitungstrassen in einem Arbeitsgang mit Hartmetall-Forstmulchern und Holzgreifern.",
      fr: "Broyez les ligneux denses, défrichez les parcelles et entretenez les couloirs techniques en un passage grâce aux rotors carbure et grappins rotatifs.",
      es: "Despeje matorral denso, recupere parcelas y mantenga derechos de vía en una sola pasada con trituradoras de carburo y pinzas forestales.",
    },
    challenges: {
      en: [
        "Sustaining rotor speed in dense hardwood saplings without overheating carrier hydraulics.",
        "Handling irregular timber and root balls quickly after felling or storm events.",
        "Protecting operators and hoses from high-energy wood debris.",
      ],
      de: [
        "Konstante Rotordrehzahl in dichtem Unterholz ohne Überhitzung der Trägerhydraulik.",
        "Zügiges Verladen von Sturmholz und Wurzelstöcken im unwegsamen Gelände.",
        "Zuverlässiger Schutz von Bediener und Hydraulikleitungen vor Holzsplitterauswurf.",
      ],
      fr: [
        "Maintenir la vitesse du rotor dans le bois dur sans surchauffer l’hydraulique.",
        "Manipuler rapidement grumes et souches après abattage ou tempête.",
        "Protéger les opérateurs et flexibles contre les projections de bois.",
      ],
      es: [
        "Mantener el régimen del rotor en madera dura sin sobrecalentar el sistema hidráulico.",
        "Cargar troncos y raíces con rapidez tras talas o temporales.",
        "Proteger al operador y las mangueras frente a proyecciones.",
      ],
    },
    recommendedSlugs: [
      "fm-1500-skid-steer-forestry-mulcher",
      "brush-cutter",
      "grapple",
      "ripper",
    ],
    internalLinks: {
      first: [{ slug: "fm-1500-skid-steer-forestry-mulcher", anchor: { en: "FM-1500 Skid Steer Forestry Mulcher", de: "FM-1500 Forstmulcher für Radlader", fr: "Broyeur forestier FM-1500", es: "Mulchador forestal FM-1500" } }],
      second: [{ slug: "grapple", anchor: { en: "Rotating Demolition & Timber Grapple RG-360", de: "Drehgreifer RG-360", fr: "Grappin tournant RG-360", es: "Pinza giratoria RG-360" } }]
    }
  },
  {
    slug: "landscaping",
    messageKey: "landscaping",
    image: "/images/tiltrotator-tr30.jpg",
    imageAlt: {
      en: "Mini excavator hydraulic tiltrotator performing precision grading and landscaping",
      de: "Minibagger-Tiltrotator beim präzisen Planieren im Garten- und Landschaftsbau",
      fr: "Mini-pelle avec tiltrotateur hydraulique en nivellement paysager de précision",
      es: "Miniexcavadora con tiltrotator hidráulico realizando nivelación y paisajismo",
    }
  internalLinks: {
    first: [productLink("brush-cutter", { en: "Reinforced Brush Cutter BC-1200", de: "Verstärkter Freischneider BC-1200", fr: "Débroussailleuse BC-1200", es: "Desbrozadora BC-1200" })],
    second: [productLink("earth-auger", { en: "Planetary Hydraulic Auger EA-4500", de: "Planeten-Bohrantrieb EA-4500", fr: "Foreuse planétaire EA-4500", es: "Ahoyador planetario EA-4500" })],
  },,
,
    title: {
      en: "Grading & Landscaping",
      de: "GaLaBau & Planierarbeiten",
      fr: "Nivellement & Paysage",
      es: "Nivelación y paisajismo",
    },
    seoTitle: {
      en: "Landscaping & Precision Grading Attachments | 100Attach",
      de: "Anbaugeräte für GaLaBau & Planierarbeiten | 100Attach",
      fr: "Accessoires hydrauliques paysagisme | 100Attach",
      es: "Implementos para paisajismo y nivelación | 100Attach",
    },
    seoDescription: {
      en: "Mini excavator tiltrotators, planetary earth augers, and brush cutters for landscaping contractors grading slopes, setting walls, and planting trees.",
      de: "Minibagger-Tiltrotatoren, Planeten-Erdbohrer und Freischneider für GaLaBau-Betriebe bei Böschungen, Pflasterarbeiten und Pflanzungen.",
      fr: "Tiltrotateurs pour mini-pelles, tarières planétaires et débroussailleuses destinés aux paysagistes pour talus, murets et plantations.",
      es: "Tiltrotators, ahoyadores planetarios y desbrozadoras para paisajistas en nivelación de taludes, muros y plantación.",
    },
    summary: {
      en: "Finish complex slopes, stone borders, and planting holes faster with minimal turf disturbance using 360° tiltrotators and compact planetary augers.",
      de: "Erstellen Sie anspruchsvolle Böschungen, Natursteinmauern und Pflanzlöcher schneller und bodenschonender mit 360°-Tiltrotatoren und Erdbohrern.",
      fr: "Réalisez talus, bordures en pierre et trous de plantation plus rapidement tout en préservant les sols grâce aux tiltrotateurs 360° et tarières.",
      es: "Complete taludes, bordillos y hoyos de plantación con menor daño al terreno mediante tiltrotators 360° y ahoyadores compactos.",
    },
    challenges: {
      en: [
        "Eliminating hand-raking and repeated track turns on finished lawns and residential yards.",
        "Drilling vertical post and tree holes cleanly in rocky or root-bound soil.",
        "Switching from excavation to boulder placement with a single compact carrier.",
      ],
      de: [
        "Weniger Handarbeit und geringere Flurschäden durch reduzierte Fahrbewegungen.",
        "Sauberes vertikales Bohren von Pfosten- und Pflanzlöchern in steinigen Böden.",
        "Nahtloser Wechsel vom Aushub zum Versetzen von Findlingen mit nur einem Bagger.",
      ],
      fr: [
        "Limiter les reprises manuelles et les marques de chenilles sur terrains aménagés.",
        "Forer droit dans des sols caillouteux ou encombrés de racines.",
        "Passer du terrassement à la pose de blocs sans changer de machine.",
      ],
      es: [
        "Reducir el repaso manual y el giro de orugas sobre jardines terminados.",
        "Perforar hoyos verticales limpios en terrenos pedregosos o con raíces.",
        "Alternar entre excavación y colocación de piedra con un solo portador.",
      ],
    },
    recommendedSlugs: [
      "tr-30-mini-excavator-tiltrotator",
      "earth-auger",
      "grapple",
      "brush-cutter",
    ],
    internalLinks: {
      first: [{ slug: "brush-cutter", anchor: { en: "Reinforced Brush Cutter BC-1200", de: "Verstärkter Freischneider BC-1200", fr: "Débroussailleuse BC-1200", es: "Desbrozadora BC-1200" } }],
      second: [{ slug: "earth-auger", anchor: { en: "Planetary Hydraulic Auger EA-4500", de: "Planeten-Bohrantrieb EA-4500", fr: "Foreuse planétaire EA-4500", es: "Ahoyador planetario EA-4500" } }]
    }
  },
  {
    slug: "demolition",
    messageKey: "demolition",
    image: "/images/hydraulic-breaker.jpg",
    imageAlt: {
      en: "Silent hydraulic breaker hammer performing selective concrete demolition on a jobsite",
      de: "Schallgedämpfter Hydraulikhammer beim selektiven Betonabbruch auf einer Baustelle",
      fr: "Brise-roche hydraulique silencieux en démolition sélective de béton",
      es: "Martillo hidráulico silencioso realizando demolición selectiva de hormigón",
    }
  internalLinks: {
    first: [productLink("hydraulic-breaker", { en: "Hydraulic Breaker MB-450", de: "Hydraulikhammer MB-450", fr: "Marteau hydraulique MB-450", es: "Martillo hidráulico MB-450" })],
    second: [productLink("ripper", { en: "High-Penetration Ripper ER-400", de: "Hochdurchdringender Reißzahn ER-400", fr: "Décompacteur ER-400", es: "Ripper de alta penetración ER-400" })],
  },,
,
    title: {
      en: "Selective Demolition",
      de: "Selektiver Rückbau",
      fr: "Démolition sélective",
      es: "Demolición selectiva",
    },
    seoTitle: {
      en: "Selective Demolition Excavator Attachments | 100Attach",
      de: "Bagger-Anbaugeräte für selektiven Rückbau | 100Attach",
      fr: "Accessoires hydrauliques démolition sélective | 100Attach",
      es: "Implementos para demolición selectiva | 100Attach",
    },
    seoDescription: {
      en: "Silent box hydraulic breakers, 360-deg sorting grapples, and dual-lock couplers engineered for interior and urban selective demolition contractors.",
      de: "Schallgedämpfte Hydraulikhämmer, 360°-Sortiergreifer und Schnellwechsler für innerstädtischen und selektiven Rückbau.",
      fr: "Brise-roches insonorisés, grappins de tri 360° et attaches rapides pour chantiers de démolition sélective urbaine.",
      es: "Martillos hidráulicos silenciosos, pinzas de clasificación 360° y enganches rápidos para demolición selectiva urbana.",
    },
    summary: {
      en: "Break reinforced concrete quietly and separate recyclable timber, rebar, and masonry cleanly with silent breakers and NM400 rotating sorting grapples.",
      de: "Brechen Sie Stahlbeton geräuscharm ab und trennen Sie Holz, Bewehrung und Mauerwerk sortenrein mit schallgedämpften Hämmern und NM400-Sortiergreifern.",
      fr: "Démolissez le béton armé à faible niveau sonore et triez bois, ferrailles et gravats grâce aux BRH silencieux et grappins rotatifs NM400.",
      es: "Demuela hormigón armado con bajo ruido y separe madera, acero y escombro mediante martillos silenciosos y pinzas giratorias NM400.",
    },
    challenges: {
      en: [
        "Meeting strict urban noise limits while maintaining daily concrete break rates.",
        "Sorting demolition fractions on site to lower landfill tipping fees.",
        "Protecting hydraulic cylinders and hoses from rebar snagging.",
      ],
      de: [
        "Einhaltung strenger Lärmgrenzwerte bei hoher täglicher Abbruchleistung.",
        "Sortenreine Trennung direkt auf der Baustelle zur Senkung der Entsorgungskosten.",
        "Schutz von Hydraulikzylindern und Leitungen vor hervorstehendem Bewehrungsstahl.",
      ],
      fr: [
        "Respecter les seuils acoustiques urbains tout en maintenant la cadence.",
        "Trier les flux sur site afin de réduire les coûts de mise en décharge.",
        "Protéger vérins et flexibles contre les fers à béton.",
      ],
      es: [
        "Cumplir límites acústicos urbanos manteniendo el ritmo de rotura.",
        "Separar fracciones reciclables en obra para reducir costes de vertedero.",
        "Proteger cilindros y latiguillos frente a armaduras de acero.",
      ],
    },
    recommendedSlugs: [
      "hydraulic-breaker",
      "grapple",
      "quick-coupler",
      "ripper",
    ],
    internalLinks: {
      first: [{ slug: "hydraulic-breaker", anchor: { en: "Hydraulic Breaker MB-450", de: "Hydraulikhammer MB-450", fr: "Marteau hydraulique MB-450", es: "Martillo hidráulico MB-450" } }],
      second: [{ slug: "ripper", anchor: { en: "High-Penetration Ripper ER-400", de: "Hochdurchdringender Reißzahn ER-400", fr: "Décompacteur ER-400", es: "Ripper de alta penetración ER-400" } }]
    }
  },
  {
    slug: "agriculture",
    messageKey: "agriculture",
    image: "/images/earth-auger.jpg",
    imageAlt: {
      en: "Hydraulic planetary earth auger drilling fence post holes on agricultural farmland",
      de: "Hydraulischer Erdbohrer beim Bohren von Zaunpfostenlöchern in der Landwirtschaft",
      fr: "Tarière hydraulique forant des trous de piquets de clôture en exploitation agricole",
      es: "Ahoyador hidráulico perforando hoyos para cercado en explotación agrícola",
    }
  internalLinks: {
    first: [productLink("earth-auger", { en: "Planetary Hydraulic Auger EA-4500", de: "Planeten-Bohrantrieb EA-4500", fr: "Foreuse planétaire EA-4500", es: "Ahoyador planetario EA-4500" })],
    second: [productLink("grapple", { en: "Rotating Demolition & Timber Grapple RG-360", de: "Drehgreifer RG-360", fr: "Grappin tournant RG-360", es: "Pinza giratoria RG-360" })],
  },,
,
    title: {
      en: "Fencing & Agriculture",
      de: "Agrar- & Zaunbau",
      fr: "Clôture & Agriculture",
      es: "Cercado y agricultura",
    },
    seoTitle: {
      en: "Agricultural & Fencing Hydraulic Attachments | 100Attach",
      de: "Hydraulik-Anbaugeräte für Agrar- & Zaunbau | 100Attach",
      fr: "Accessoires hydrauliques agriculture & clôture | 100Attach",
      es: "Implementos hidráulicos agrícolas | 100Attach",
    },
    seoDescription: {
      en: "Planetary earth augers, irrigation chain trenchers, brush cutters, and forestry mulchers for farms, vineyards, and rural fencing contractors.",
      de: "Planeten-Erdbohrer, Bewässerungs-Grabenfräsen, Freischneider und Forstmulcher für Landwirtschaft, Weinbau und Zaunbaubetriebe.",
      fr: "Tarières planétaires, trancheuses d’irrigation, débroussailleuses et broyeurs forestiers pour exploitations agricoles et poseurs de clôtures.",
      es: "Ahoyadores planetarios, zanjadoras de riego, desbrozadoras y trituradoras forestales para fincas, viñedos y cercados rurales.",
    },
    summary: {
      en: "Equip farm skid steers and compact excavators for rapid fence post boring, irrigation line trenching, and pasture brush reclamation.",
      de: "Rüsten Sie Hof-Kompaktlader und Minibagger für schnelle Zaunpfahlbohrungen, Bewässerungsgräben und Weidepflege aus.",
      fr: "Équipez chargeuses et mini-pelles agricoles pour le forage de piquets, les tranchées d’irrigation et l’entretien des pâtures.",
      es: "Equipe minicargadoras y miniexcavadoras agrícolas para perforación de postes, zanjas de riego y limpieza de pastizales.",
    },
    challenges: {
      en: [
        "Drilling hundreds of straight post holes in compacted clay or stony pastures.",
        "Trenching narrow irrigation lines across orchards with minimal soil disruption.",
        "Reclaiming overgrown fence lines invaded by woody brush.",
      ],
      de: [
        "Zügiges Bohren hunderter gerader Pfostenlöcher in hartem oder steinigem Boden.",
        "Schmale Bewässerungsgräben in Obst- und Weinanlagen mit minimalem Bodeneingriff.",
        "Effektive Rückgewinnung stark verbuschter Weide- und Zaunränder.",
      ],
      fr: [
        "Forer des centaines de trous droits en sol argileux ou pierreux.",
        "Ouvrir des tranchées d’irrigation étroites sans endommager les parcelles.",
        "Débroussailler durablement les bordures envahies par les ligneux.",
      ],
      es: [
        "Perforar cientos de hoyos rectos en suelos arcillosos o pedregosos.",
        "Abrir zanjas estrechas de riego con mínima alteración del cultivo.",
        "Recuperar linderos invadidos por matorral leñoso.",
      ],
    },
    recommendedSlugs: [
      "earth-auger",
      "trencher",
      "fm-1500-skid-steer-forestry-mulcher",
      "brush-cutter",
    ],
    internalLinks: {
      first: [{ slug: "earth-auger", anchor: { en: "Planetary Hydraulic Auger EA-4500", de: "Planeten-Bohrantrieb EA-4500", fr: "Foreuse planétaire EA-4500", es: "Ahoyador planetario EA-4500" } }],
      second: [{ slug: "grapple", anchor: { en: "Rotating Demolition & Timber Grapple RG-360", de: "Drehgreifer RG-360", fr: "Grappin tournant RG-360", es: "Pinza giratoria RG-360" } }]
    }
  },
  {
    slug: "road-maintenance",
    messageKey: "roadMaintenance",
    image: "/images/tiltrotator-tr60.jpg",
    imageAlt: {
      en: "Compact excavator with TR-60 hydraulic tiltrotator maintaining roadside slopes and drainage ditches",
      de: "Kompaktbagger mit Hydraulik-Tiltrotator TR-60 bei der Straßen- und Bankettpflege",
      fr: "Pelle compacte avec tiltrotateur TR-60 entretenant accotements et fossés routiers",
      es: "Excavadora compacta con tiltrotator TR-60 manteniendo cunetas y taludes viales",
    }
  internalLinks: {
    first: [productLink("compactor-plate", { en: "Hydraulic Plate Compactor CP-350", de: "Hydraulik-Plattenverdichter CP-350", fr: "Plaque vibrante CP-350", es: "Placa vibradora CP-350" })],
    second: [productLink("trencher", { en: "Trencher HT-1200", de: "Grabenfräse HT-1200", fr: "Trancheuse HT-1200", es: "Zanjadora HT-1200" })],
  },,
,
    title: {
      en: "Roadside & Municipal Maintenance",
      de: "Straßen- & Bankettpflege",
      fr: "Entretien routier & voirie",
      es: "Mantenimiento vial y municipal",
    },
    seoTitle: {
      en: "Roadside & Municipal Excavator Attachments | 100Attach",
      de: "Anbaugeräte für Straßen- & Bankettpflege | 100Attach",
      fr: "Accessoires hydrauliques entretien routier | 100Attach",
      es: "Implementos para mantenimiento vial | 100Attach",
    },
    seoDescription: {
      en: "Compact excavator tiltrotators, roadside brush cutters, forestry mulchers, and hydraulic breakers for municipal highway and drainage maintenance crews.",
      de: "Kompaktbagger-Tiltrotatoren, Bankett-Mulcher, Forstmulcher und Hydraulikhämmer für kommunale Straßenmeistereien und Bauhöfe.",
      fr: "Tiltrotateurs, débroussailleuses d’accotement, broyeurs forestiers et BRH pour services techniques municipaux et entretien routier.",
      es: "Tiltrotators, desbrozadoras, trituradoras forestales y martillos para brigadas municipales de conservación vial y drenaje.",
    },
    summary: {
      en: "Keep shoulders, stormwater ditches, and roadside sightlines clear while minimizing lane closures with 360° tiltrotators and high-output brush cutters.",
      de: "Halten Sie Bankette, Entwässerungsgräben und Sichtfelder bei minimaler Verkehrsbehinderung mit 360°-Tiltrotatoren und Mulchgeräten frei.",
      fr: "Entretenez accotements, fossés pluviaux et visibilité routière tout en réduisant l’emprise sur chaussée grâce aux tiltrotateurs et débroussailleuses.",
      es: "Mantenga arcenes, cunetas y visibilidad vial reduciendo cortes de carril mediante tiltrotators 360° y desbrozadoras hidráulicas.",
    },
    challenges: {
      en: [
        "Reprofiling roadside drainage ditches from a single lane without crossing into traffic.",
        "Clearing fast-growing brush and overhanging branches along rural highways.",
        "Patching asphalt and compacting utility cuts quickly before reopening lanes.",
      ],
      de: [
        "Profilieren von Entwässerungsgräben von einer Fahrspur ohne aufwendige Vollsperrung.",
        "Freischneiden schnell wachsender Böschungen und Lichtraumprofile an Landstraßen.",
        "Zügiges Aufbrechen und Verdichten bei Asphaltreparaturen vor Verkehrsfreigabe.",
      ],
      fr: [
        "Curer et profiler les fossés depuis une seule voie sans gêner la circulation.",
        "Maîtriser la végétation sur talus et abords de routes secondaires.",
        "Découper l’enrobé et compacter rapidement avant réouverture de la voie.",
      ],
      es: [
        "Reperfilar cunetas desde un solo carril sin invadir el tráfico activo.",
        "Despejar vegetación y ramas en márgenes de carreteras secundarias.",
        "Reparar asfalto y compactar zanjas antes de reabrir la circulación.",
      ],
    },
    recommendedSlugs: [
      "tr-60-compact-excavator-tiltrotator",
      "brush-cutter",
      "fm-1500-skid-steer-forestry-mulcher",
      "compactor-plate",
      "hydraulic-breaker",
    ],
    internalLinks: {
      first: [{ slug: "compactor-plate", anchor: { en: "Hydraulic Plate Compactor CP-350", de: "Hydraulik-Plattenverdichter CP-350", fr: "Plaque vibrante CP-350", es: "Placa vibradora CP-350" } }],
      second: [{ slug: "trencher", anchor: { en: "Trencher HT-1200", de: "Grabenfräse HT-1200", fr: "Trancheuse HT-1200", es: "Zanjadora HT-1200" } }]
    }
  },
];

export function getIndustryBySlug(slug: string): IndustryProfile | undefined {
  return industriesData.find((item) => item.slug === slug);
}
