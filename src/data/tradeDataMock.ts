export interface CountryInfo {
  code: string; // ISO 2-letter
  name: string;
  flag: string;
  region: string;
  totalExports2025Billion: number;
  totalImports2025Billion: number;
  topExports: string[];
  topImports: string[];
  mainPartners: string[];
}

export interface HSCode {
  code: string;
  name: string;
  level: number; // 1 = Section, 2 = Chapter, 3 = Heading
  parent?: string;
}

export interface TradeDataPoint {
  year: number;
  valueUSD: number; // in USD
  weightTons: number;
  quantityUnits: number;
  unitValue: number; // USD per unit
  yoyGrowth: number; // percentage
}

export const COUNTRIES: CountryInfo[] = [
  {
    code: "US",
    name: "United States",
    flag: "🇺🇸",
    region: "North America",
    totalExports2025Billion: 2010.5,
    totalImports2025Billion: 3120.2,
    topExports: ["8542 Integrated Circuits", "2711 Petroleum Gas", "8708 Motor Vehicle Parts", "3004 Medicaments"],
    topImports: ["8703 Passenger Cars", "8517 Smartphones", "8471 Computers", "3004 Medicaments"],
    mainPartners: ["CN", "MX", "CA", "DE", "JP"]
  },
  {
    code: "CN",
    name: "China",
    flag: "🇨🇳",
    region: "East Asia",
    totalExports2025Billion: 3380.4,
    totalImports2025Billion: 2556.1,
    topExports: ["8517 Smartphones", "8471 Computers", "8542 Integrated Circuits", "8703 Electric Vehicles"],
    topImports: ["2709 Crude Petroleum", "8542 Integrated Circuits", "2601 Iron Ores", "8708 Vehicle Parts"],
    mainPartners: ["US", "HK", "JP", "KR", "DE"]
  },
  {
    code: "DE",
    name: "Germany",
    flag: "🇩🇪",
    region: "Europe",
    totalExports2025Billion: 1680.2,
    totalImports2025Billion: 1420.5,
    topExports: ["8703 Passenger Cars", "3004 Medicaments", "8708 Vehicle Parts", "8479 Industrial Machinery"],
    topImports: ["8542 Integrated Circuits", "3004 Medicaments", "8703 Cars", "2711 Petroleum Gas"],
    mainPartners: ["US", "FR", "CN", "NL", "PL"]
  },
  {
    code: "JP",
    name: "Japan",
    flag: "🇯🇵",
    region: "East Asia",
    totalExports2025Billion: 746.8,
    totalImports2025Billion: 785.4,
    topExports: ["8703 Passenger Cars", "8542 Integrated Circuits", "8708 Vehicle Parts", "8479 Machinery"],
    topImports: ["2709 Crude Petroleum", "2711 Petroleum Gas", "8542 Integrated Circuits", "3004 Medicaments"],
    mainPartners: ["CN", "US", "KR", "TW", "AU"]
  },
  {
    code: "GB",
    name: "United Kingdom",
    flag: "🇬🇧",
    region: "Europe",
    totalExports2025Billion: 520.1,
    totalImports2025Billion: 825.6,
    topExports: ["7108 Gold", "8703 Cars", "2709 Crude Petroleum", "8411 Gas Turbines"],
    topImports: ["8703 Cars", "7108 Gold", "8517 Smartphones", "3004 Medicaments"],
    mainPartners: ["US", "DE", "CN", "NL", "FR"]
  },
  {
    code: "IN",
    name: "India",
    flag: "🇮🇳",
    region: "South Asia",
    totalExports2025Billion: 450.6,
    totalImports2025Billion: 670.3,
    topExports: ["2710 Refined Petroleum", "7113 Jewelry", "3004 Medicaments", "8517 Smartphones"],
    topImports: ["2709 Crude Petroleum", "7108 Gold", "2701 Coal", "8542 Integrated Circuits"],
    mainPartners: ["US", "AE", "CN", "SA", "SG"]
  },
  {
    code: "BR",
    name: "Brazil",
    flag: "🇧🇷",
    region: "South America",
    totalExports2025Billion: 340.2,
    totalImports2025Billion: 250.6,
    topExports: ["1201 Soybeans", "2709 Crude Petroleum", "2601 Iron Ores", "0202 Frozen Beef"],
    topImports: ["2710 Refined Petroleum", "3105 Fertilizers", "8542 Integrated Circuits", "8708 Vehicle Parts"],
    mainPartners: ["CN", "US", "AR", "DE", "NL"]
  },
  {
    code: "AU",
    name: "Australia",
    flag: "🇦🇺",
    region: "Oceania",
    totalExports2025Billion: 375.4,
    totalImports2025Billion: 290.1,
    topExports: ["2601 Iron Ores", "2701 Coal", "2711 Petroleum Gas", "7108 Gold"],
    topImports: ["2710 Refined Petroleum", "8703 Cars", "8704 Trucks", "8517 Smartphones"],
    mainPartners: ["CN", "JP", "KR", "US", "IN"]
  },
  {
    code: "SA",
    name: "Saudi Arabia",
    flag: "🇸🇦",
    region: "Middle East",
    totalExports2025Billion: 320.8,
    totalImports2025Billion: 210.4,
    topExports: ["2709 Crude Petroleum", "3901 Polymers of Ethylene", "2710 Refined Petroleum", "2905 Acyclic Alcohols"],
    topImports: ["8703 Cars", "8517 Smartphones", "3004 Medicaments", "8471 Computers"],
    mainPartners: ["CN", "IN", "JP", "KR", "US"]
  },
  {
    code: "ZA",
    name: "South Africa",
    flag: "🇿🇦",
    region: "Africa",
    totalExports2025Billion: 110.5,
    totalImports2025Billion: 115.2,
    topExports: ["7110 Platinum", "2601 Iron Ores", "2701 Coal", "8703 Cars"],
    topImports: ["2710 Refined Petroleum", "8517 Smartphones", "8708 Vehicle Parts", "8542 Integrated Circuits"],
    mainPartners: ["CN", "US", "DE", "JP", "UK"]
  }
];

export const HS_CODES: HSCode[] = [
  // SECTION I: Live Animals & Animal Products
  { code: "SEC-I", name: "Section I: Live Animals & Animal Products", level: 1 },
  { code: "01", name: "Chapter 01: Live Animals", level: 2, parent: "SEC-I" },
  { code: "0101", name: "0101 Horses, asses, mules and hinnies, live", level: 3, parent: "01" },
  { code: "0102", name: "0102 Bovine animals, live", level: 3, parent: "01" },
  { code: "02", name: "Chapter 02: Meat and Edible Meat Offal", level: 2, parent: "SEC-I" },
  { code: "0201", name: "0201 Meat of bovine animals, fresh or chilled", level: 3, parent: "02" },
  { code: "0207", name: "0207 Meat and edible offal of poultry, fresh, chilled or frozen", level: 3, parent: "02" },
  { code: "03", name: "Chapter 03: Fish and Crustaceans", level: 2, parent: "SEC-I" },
  { code: "0302", name: "0302 Fish, fresh or chilled (excluding fillets)", level: 3, parent: "03" },
  { code: "0306", name: "0306 Crustaceans, live, fresh, chilled, frozen", level: 3, parent: "03" },

  // SECTION II: Vegetable Products
  { code: "SEC-II", name: "Section II: Vegetable Products", level: 1 },
  { code: "10", name: "Chapter 10: Cereals", level: 2, parent: "SEC-II" },
  { code: "1001", name: "1001 Wheat and meslin", level: 3, parent: "10" },
  { code: "1006", name: "1006 Rice", level: 3, parent: "10" },
  { code: "12", name: "Chapter 12: Oil Seeds and Oleaginous Fruits", level: 2, parent: "SEC-II" },
  { code: "1201", name: "1201 Soya beans, whether or not broken", level: 3, parent: "12" },

  // SECTION V: Mineral Products
  { code: "SEC-V", name: "Section V: Mineral Products", level: 1 },
  { code: "27", name: "Chapter 27: Mineral Fuels, Mineral Oils and Products", level: 2, parent: "SEC-V" },
  { code: "2701", name: "2701 Coal; briquettes, ovoids and similar solid fuels", level: 3, parent: "27" },
  { code: "2709", name: "2709 Crude petroleum oils and oils obtained from bituminous minerals", level: 3, parent: "27" },
  { code: "2710", name: "2710 Refined petroleum oils and preparations", level: 3, parent: "27" },
  { code: "2711", name: "2711 Petroleum gases and other gaseous hydrocarbons", level: 3, parent: "27" },

  // SECTION VI: Products of Chemical or Allied Industries
  { code: "SEC-VI", name: "Section VI: Products of the Chemical or Allied Industries", level: 1 },
  { code: "30", name: "Chapter 30: Pharmaceutical Products", level: 2, parent: "SEC-VI" },
  { code: "3004", name: "3004 Medicaments consisting of mixed or unmixed products for therapeutic uses", level: 3, parent: "30" },
  { code: "31", name: "Chapter 31: Fertilizers", level: 2, parent: "SEC-VI" },
  { code: "3105", name: "3105 Mineral or chemical fertilizers", level: 3, parent: "31" },

  // SECTION XIV: Natural or Cultured Pearls, Precious Stones & Metals
  { code: "SEC-XIV", name: "Section XIV: Precious Stones, Precious Metals & Jewelry", level: 1 },
  { code: "71", name: "Chapter 71: Precious Stones, Metals, Pearls and Jewelry", level: 2, parent: "SEC-XIV" },
  { code: "7108", name: "7108 Gold (including gold plated with platinum), unwrought", level: 3, parent: "71" },
  { code: "7113", name: "7113 Articles of jewelry and parts thereof, of precious metal", level: 3, parent: "71" },

  // SECTION XVI: Machinery & Mechanical Appliances; Electrical Equipment
  { code: "SEC-XVI", name: "Section XVI: Machinery & Electrical Equipment", level: 1 },
  { code: "84", name: "Chapter 84: Nuclear Reactors, Boilers, Machinery and Appliances", level: 2, parent: "SEC-XVI" },
  { code: "8471", name: "8471 Automatic data processing machines (computers, magnetic readers)", level: 3, parent: "84" },
  { code: "8479", name: "8479 Machines and mechanical appliances having individual functions", level: 3, parent: "84" },
  { code: "85", name: "Chapter 85: Electrical Machinery, Telecommunications, Sound Recorders", level: 2, parent: "SEC-XVI" },
  { code: "8517", name: "8517 Telephone sets, smartphones, transmission apparatus", level: 3, parent: "85" },
  { code: "8542", name: "8542 Electronic integrated circuits", level: 3, parent: "85" },

  // SECTION XVII: Vehicles, Aircraft, Vessels and Transport Equipment
  { code: "SEC-XVII", name: "Section XVII: Vehicles, Aircraft, Vessels & Transport Equipment", level: 1 },
  { code: "87", name: "Chapter 87: Vehicles Other Than Railway or Tramway", level: 2, parent: "SEC-XVII" },
  { code: "8703", name: "8703 Passenger motor cars and other motor vehicles", level: 3, parent: "87" },
  { code: "8708", name: "8708 Parts and accessories of the motor vehicles of headings 8701 to 8705", level: 3, parent: "87" }
];

// Seeded pseudorandom function to get consistent charts
function seededRandom(str: string): () => number {
  let h = 1779033703 ^ str.length;
  for (let i = 0; i < str.length; i++) {
    h = Math.imul(h ^ str.charCodeAt(i), 3432918353);
    h = (h << 13) | (h >>> 19);
  }
  return function() {
    h = Math.imul(h ^ (h >>> 16), 2246822507);
    h = Math.imul(h ^ (h >>> 13), 3266489909);
    return ((h ^= h >>> 16) >>> 0) / 4294967296;
  };
}

export function generateTradeSeries(
  reporter: string,
  partner: string,
  flow: "import" | "export",
  commodityCode: string
): TradeDataPoint[] {
  const seedKey = `${reporter}-${partner}-${flow}-${commodityCode}`;
  const rand = seededRandom(seedKey);
  
  // Base magnitude determined by country sizes and product codes
  const rInfo = COUNTRIES.find(c => c.code === reporter);
  const pInfo = COUNTRIES.find(c => c.code === partner);
  
  const rWeight = rInfo ? (flow === "export" ? rInfo.totalExports2025Billion : rInfo.totalImports2025Billion) : 100;
  const pWeight = pInfo ? (flow === "import" ? pInfo.totalExports2025Billion : pInfo.totalImports2025Billion) : 100;
  
  // Base value in Millions of USD
  let baseValue = (rWeight * pWeight) / 100000;
  
  // Adjust base value based on specific commodity code matching
  if (commodityCode.startsWith("SEC-")) {
    baseValue *= 4.5;
  } else if (commodityCode.length === 2) {
    baseValue *= 1.8;
  } else {
    baseValue *= 0.45;
  }

  // Factor in natural trade ties (e.g. US-CN, DE-US)
  const arePartners = rInfo?.mainPartners.includes(partner) || pInfo?.mainPartners.includes(reporter);
  if (arePartners) baseValue *= 3.0;

  if (reporter === partner) baseValue = 0; // No self-trade

  const series: TradeDataPoint[] = [];
  let previousValue = baseValue * (0.8 + rand() * 0.4);

  // Generate 2015 - 2025 data points
  for (let year = 2015; year <= 2025; year++) {
    // Annual fluctuation factor
    const macroTrend = 1.0 + (year - 2015) * 0.04; // steady economic growth
    const cycleFactor = 0.9 + rand() * 0.25;
    
    // Covid shock in 2020
    const covidFactor = year === 2020 ? 0.85 : (year === 2021 ? 1.15 : 1.0);
    
    const valueUSD = Math.round(previousValue * macroTrend * cycleFactor * covidFactor * 100) / 100;
    
    // Net weight in metric tons (derived from USD with unit price)
    const unitPriceSeed = 5 + Math.floor(rand() * 200); // USD per unit/ton
    const weightTons = Math.round((valueUSD * 1000000) / (unitPriceSeed * 1.5));
    const quantityUnits = Math.round(weightTons * (1 + rand() * 5));
    const unitValue = Math.round((valueUSD * 1000000 / quantityUnits) * 100) / 100;
    
    const yoyGrowth = series.length > 0 
      ? Math.round(((valueUSD - series[series.length - 1].valueUSD) / series[series.length - 1].valueUSD) * 1000) / 10
      : 0;

    series.push({
      year,
      valueUSD,
      weightTons,
      quantityUnits,
      unitValue,
      yoyGrowth
    });

    previousValue = valueUSD;
  }

  return series;
}
