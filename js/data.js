export const PRICE_FOOTNOTE =
  "Preise erhalten Sie im persönlichen Angebot inkl. Einbau. Verfügbarkeit und Modellwechsel vorbehalten.";

export const SYSTEMS = [
  {
    id: "mono25",
    title: "Mono-Split · 1 Raum",
    detail: "2,5 kW · bis ca. 25 m²",
    hint: "Ideal für Schlafzimmer, Kinderzimmer oder Homeoffice.",
  },
  {
    id: "mono35",
    title: "Mono-Split · 1 Raum",
    detail: "3,5 kW · bis ca. 40 m²",
    hint: "Für Wohnzimmer und größere Einzelräume.",
  },
  {
    id: "multi2",
    title: "Multi-Split · 2 Räume",
    detail: "2 Innengeräte · 1 Außengerät",
    hint: "Wenn außen nur Platz für ein Gerät ist.",
  },
  {
    id: "plus",
    title: "3+ Räume / Gewerbe",
    detail: "Individuelle Planung",
    hint: "Individuelle Planung nach Besichtigung.",
  },
];

export const OBJECTS = [
  { id: "wohnung", label: "Eigentumswohnung" },
  { id: "haus", label: "Haus" },
  { id: "buero", label: "Büro / Gewerbe" },
];

export const BRANDS = [
  {
    id: "daikin",
    name: "Daikin",
    tier: "Premium",
    profile:
      "Klima-Spezialist, gegründet 1924, mit sehr breitem Programm – vom Wandgerät für das Schlafzimmer bis zur Lösung für Gewerbeobjekte.",
    series: "Sensira, Multi-Split 2MXF",
    extras: "Weitere Serien: Perfera, Emura (Design)",
    strengths: [
      "Perfera sehr leise: Schalldruckpegel ab 19 dB(A) im Flüsterbetrieb",
      "Perfera: Flash Streamer und Silber-Allergenfilter",
      "Perfera: Onecta App, Alexa oder Google Assistant",
      "Emura: schlankes Design-Wandgerät in Weiß, Silber oder Schwarz",
    ],
    ideal: ["Einzelräume", "Mehrere Räume", "Allergiker (Perfera)", "Design (Emura)"],
    packages: [
      { system: "mono25", typ: "Mono-Split", kw: "2,5", modell: "Sensira FTXF25F / RXF25F" },
      { system: "mono35", typ: "Mono-Split", kw: "3,3", modell: "Sensira FTXF35F / RXF35F" },
      { system: "multi2", typ: "Multi-Split 2 Räume", kw: "2 × 2,5", modell: "2MXF40B + 2 × FTXF25F (Sensira)" },
    ],
  },
  {
    id: "mitsubishi",
    name: "Mitsubishi Electric",
    tier: "Premium",
    profile:
      "Technologiekonzern mit einem umfangreichen Klima- und Lüftungsprogramm in Deutschland – vom kompakten Standard- bis zum Design-Wandgerät.",
    series: "MSZ-HR, MSZ-AY, Multi-Split MXZ",
    extras: "Weitere Serien: Diamond MSZ-LN (Design)",
    strengths: [
      "MSZ-AY besonders leise: ab 18 dB(A), mit Nachtmodus",
      "Diamond MSZ-LN in vier Farben, mit 3D i-see Sensor",
      "Plasma-Quad-Plus-Filter (MSZ-LN serienmäßig, MSZ-AY optional)",
      "WLAN-Steuerung per MELCloud App",
    ],
    ideal: ["Schlafzimmer", "Design-Wohnräume", "Smart Home", "Mehrere Räume"],
    packages: [
      { system: "mono25", typ: "Mono-Split", kw: "2,5", modell: "MSZ-HR25VFK / MUZ-HR25VF" },
      { system: "mono35", typ: "Mono-Split", kw: "3,5", modell: "MSZ-AY35VGK / MUZ-AY35VG" },
      { system: "multi2", typ: "Multi-Split 2 Räume", kw: "2 × 2,5", modell: "MXZ-2HA40VF + 2 × MSZ-HR25VFK" },
    ],
  },
  {
    id: "panasonic",
    name: "Panasonic",
    tier: "Premium",
    profile:
      "Elektronikkonzern mit eigener Klimasparte. Im Angebot mit der Serie BZ; Aushängeschild ist die Etherea-Serie mit nanoe™ X-Technologie.",
    series: "BZ (KIT-BZ), Multi-Split mit Etherea",
    extras: "Weitere Serien: Etherea Z / XZ als Mono-Split",
    strengths: [
      "Etherea: nanoe™ X zur Verbesserung der Raumluftqualität",
      "Etherea: Flüsterbetrieb ab 19 dB(A)",
      "Etherea: WLAN integriert, Comfort Cloud App",
      "Etherea: Effizienz bis A+++ (Kühlen & Heizen)",
    ],
    ideal: ["Einzelräume", "Mehrere Räume", "Luftqualität (Etherea)", "Ganzjährig heizen"],
    packages: [
      { system: "mono25", typ: "Mono-Split", kw: "2,5", modell: "KIT-BZ25 (CS-BZ25CKE / CU-BZ25CKE)" },
      { system: "mono35", typ: "Mono-Split", kw: "3,5", modell: "KIT-BZ35" },
      { system: "multi2", typ: "Multi-Split 2 Räume", kw: "2 × 2,5", modell: "CU-2Z35CBE + 2 × CS-Z25CKEW (Etherea)" },
    ],
  },
  {
    id: "lg",
    name: "LG",
    tier: "Mittelklasse–Premium",
    profile:
      "Elektronikkonzern, bekannt für smarte Haushaltsgeräte. Bei Klimageräten setzt LG stark auf Design und App-Steuerung.",
    series: "WiFi Pro, Infinity, Multi-Split",
    extras: "Weitere Serien: ARTCOOL AI Air, ARTCOOL Gallery (Design)",
    strengths: [
      "ARTCOOL Gallery: Front als Bild- bzw. Displayfläche",
      "Steuerung per LG ThinQ App",
      "ARTCOOL Gallery: Plasmaster Ionizer++",
      "Laut LG 10 Jahre Garantie auf den Dual-Inverter-Kompressor",
    ],
    ideal: ["Budget", "Einzelräume", "Mehrere Räume", "Design (ARTCOOL)"],
    packages: [
      { system: "mono25", typ: "Mono-Split", kw: "2,5", modell: "WiFi Pro WZ09AWN / WZ09AWU" },
      { system: "mono35", typ: "Mono-Split", kw: "3,5", modell: "Infinity EZ12CYN / EZ12CYU" },
      { system: "multi2", typ: "Multi-Split 2 Räume", kw: "2 × 2,5", modell: "RM2U15 + 2 × RMN09" },
    ],
  },
  {
    id: "samsung",
    name: "Samsung",
    tier: "Mittelklasse–Premium",
    profile:
      "Elektronikkonzern. Im Angebot mit der Serie AR35; Markenzeichen der Premiumgeräte ist die WindFree™-Technik für zugfreies Kühlen.",
    series: "AR35, Multi-Split mit Cebu",
    extras: "Weitere Serien: WindFree™ Elite S2, WindFree™ Avant S2",
    strengths: [
      "WindFree™: Luft strömt sanft durch ca. 23.000 Mikroöffnungen – ohne kalte Zugluft",
      "Steuerung per SmartThings App",
      "WindFree™ S2: Bewegungs- bzw. Radarsensor",
      "WindFree™ Elite S2: bis A+++ (Kühlen & Heizen)",
    ],
    ideal: ["Budget", "Einzelräume", "Homeoffice", "Zugfrei (WindFree™)"],
    packages: [
      {
        system: "mono25",
        typ: "Mono-Split",
        kw: "2,6",
        modell: "AR35 AR40H09C1AMNEU / AR40H09C1AMXEU",
      },
      { system: "mono35", typ: "Mono-Split", kw: "3,5", modell: "AR35 AR40H12C1AMNEU / AR40H12C1AMXEU" },
      { system: "multi2", typ: "Multi-Split 2 Räume", kw: "2 × 2,0", modell: "AJ040TXJ2KG + 2 × AR50F07C1AHNEU (Cebu)" },
    ],
  },
  {
    id: "toshiba",
    name: "Toshiba",
    tier: "Mittelklasse",
    profile:
      "Traditionsmarke im Klimabereich. Solide Inverter-Geräte für Wohnräume und kleinere Gewerbeflächen.",
    series: "Seiya Classic, Multi-Split",
    extras: "Weitere Serien: HAORI (Design), SEIYA+",
    strengths: [
      "HAORI: austauschbarer Stoffbezug – individuell gestaltbar",
      "HAORI: 19 dB(A) im Quiet-Betrieb, WLAN, Alexa & Google",
      "SEIYA+: A++ im Kühlen und Heizen",
      "SEIYA+: Silent-Modus senkt das Außengerät um 5 dB(A)",
    ],
    ideal: ["Einzelräume", "Mehrere Räume", "Design (HAORI)", "Dichte Nachbarschaft"],
    packages: [
      { system: "mono25", typ: "Mono-Split", kw: "2,5", modell: "Seiya Classic RAS-B10B2KVG-E2 / RAS-10B2AVG-E2" },
      { system: "mono35", typ: "Mono-Split", kw: "3,5", modell: "Seiya Classic RAS-B13B2KVG-E3" },
      { system: "multi2", typ: "Multi-Split 2 Räume", kw: "2 × 2,5", modell: "RAS-2M14G3AVG-E + 2 × RAS-B10B2KVG-E2" },
    ],
  },
];

export function formatPrice() {
  return "Individuelles Angebot inkl. Einbau";
}

export function findPackage(brandId, systemId) {
  const brand = BRANDS.find((b) => b.id === brandId);
  if (!brand) return null;
  if (systemId === "plus") {
    return {
      brand,
      pkg: {
        system: "plus",
        typ: "3+ Räume / Gewerbe",
        kw: "nach Bedarf",
        modell: "Individuelle Planung",
      },
    };
  }
  const pkg = brand.packages.find((p) => p.system === systemId);
  if (!pkg) {
    return {
      brand,
      pkg: {
        system: systemId,
        typ: SYSTEMS.find((s) => s.id === systemId)?.title || systemId,
        kw: "nach Bedarf",
        modell: "Passendes Modell nach Beratung",
      },
    };
  }
  return { brand, pkg };
}

export function startingPrice() {
  return "Individuelles Angebot inkl. Einbau";
}
