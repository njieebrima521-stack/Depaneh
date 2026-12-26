import type { Vehicle } from "./data";
import { demoVehicles, normalizeChassis } from "./vehicle-search";

export type DecodedVinResult = Vehicle & {
  source: "Local demo match" | "Live VIN Registry" | "VIN WMI Estimate";
  bodyClass?: string;
  driveType?: string;
  fuelType?: string;
  plantCountry?: string;
};

export const sampleVins = [
  { label: "Toyota Hilux (demo)", vin: "JT123456789012345" },
  { label: "Mercedes-Benz", vin: "WDDGF4HB5DR278412" },
  { label: "BMW 3 Series", vin: "WBA8E9G54HNU26142" },
  { label: "Audi A4", vin: "WAUFFAFL1EN019284" },
];

// ISO 3779 WMI (World Manufacturer Identifier) lookup for offline & non-US VIN decoding.
const wmiMakes: Record<string, string> = {
  WDB: "Mercedes-Benz",
  WDD: "Mercedes-Benz",
  WDC: "Mercedes-Benz",
  WDF: "Mercedes-Benz",
  W1K: "Mercedes-Benz",
  W1N: "Mercedes-Benz",
  W1V: "Mercedes-Benz",
  "4JG": "Mercedes-Benz",
  "55S": "Mercedes-Benz",
  WBA: "BMW",
  WBS: "BMW",
  WBY: "BMW",
  WBX: "BMW",
  "5UX": "BMW",
  "5YM": "BMW",
  WAU: "Audi",
  WA1: "Audi",
  WUA: "Audi",
  TRU: "Audi",
  WVW: "Volkswagen",
  WVG: "Volkswagen",
  WV1: "Volkswagen",
  WV2: "Volkswagen",
  "3VW": "Volkswagen",
  "1VW": "Volkswagen",
  WP0: "Porsche",
  WP1: "Porsche",
  SAL: "Land Rover",
  SAD: "Land Rover",
  SAJ: "Jaguar",
  WMW: "MINI",
  JT1: "Toyota",
  JT2: "Toyota",
  JT3: "Toyota",
  JT4: "Toyota",
  JTD: "Toyota",
  JTE: "Toyota",
  JTM: "Toyota",
  JTN: "Toyota",
  AHT: "Toyota",
  MR0: "Toyota",
  "4T1": "Toyota",
  "4T3": "Toyota",
  "5TD": "Toyota",
  "5TF": "Toyota",
  JTH: "Lexus",
  JTJ: "Lexus",
  "2T2": "Lexus",
  JN1: "Nissan",
  JN3: "Nissan",
  JN8: "Nissan",
  "1N4": "Nissan",
  "1N6": "Nissan",
  "5N1": "Nissan",
  VSK: "Nissan",
  MNT: "Nissan",
  JHM: "Honda",
  JHL: "Honda",
  "1HG": "Honda",
  "2HG": "Honda",
  "5J6": "Honda",
  SHH: "Honda",
  KMH: "Hyundai",
  KMF: "Hyundai",
  KM8: "Hyundai",
  "5NM": "Hyundai",
  TMA: "Hyundai",
  KNA: "Kia",
  KND: "Kia",
  KNE: "Kia",
  "5XY": "Kia",
  U5Y: "Kia",
  "1FA": "Ford",
  "1FM": "Ford",
  "1FT": "Ford",
  WF0: "Ford",
  "6FP": "Ford",
  MPB: "Ford",
  JA3: "Mitsubishi",
  JA4: "Mitsubishi",
  JMB: "Mitsubishi",
  MMB: "Mitsubishi",
  JM1: "Mazda",
  JM3: "Mazda",
  JMZ: "Mazda",
  JF1: "Subaru",
  JF2: "Subaru",
  YV1: "Volvo",
  YV4: "Volvo",
  VF3: "Peugeot",
  VF1: "Renault",
  UU1: "Renault",
  "1G1": "Chevrolet",
  "1GC": "Chevrolet",
  "1GT": "Chevrolet",
  KL1: "Chevrolet",
  "1C4": "Jeep",
  "1J4": "Jeep",
  JA7: "Isuzu",
  MP1: "Isuzu",
  JSA: "Suzuki",
  JS3: "Suzuki",
  TSM: "Suzuki",
};

const wmi2Makes: Record<string, string> = {
  JT: "Toyota",
  JN: "Nissan",
  JH: "Honda",
  JM: "Mazda",
  JF: "Subaru",
  JS: "Suzuki",
  WB: "BMW",
  WD: "Mercedes-Benz",
  WA: "Audi",
  WV: "Volkswagen",
  WP: "Porsche",
  KM: "Hyundai",
  KN: "Kia",
  VF: "Renault",
  YV: "Volvo",
  SA: "Land Rover",
};

const wmiRegions: Record<string, string> = {
  W: "Germany",
  J: "Japan",
  K: "South Korea",
  S: "United Kingdom",
  V: "France / Spain",
  Y: "Sweden",
  "1": "United States",
  "2": "Canada",
  "3": "Mexico",
  "4": "United States",
  "5": "United States",
  "6": "Australia",
  A: "South Africa",
  M: "Thailand / Asia",
};

// Standard ISO 3779 10th-character model year cycle (2001–2029, falling back to 1980–2000 when unambiguous).
const yearCodes: Record<string, number> = {
  A: 2010,
  B: 2011,
  C: 2012,
  D: 2013,
  E: 2014,
  F: 2015,
  G: 2016,
  H: 2017,
  J: 2018,
  K: 2019,
  L: 2020,
  M: 2021,
  N: 2022,
  P: 2023,
  R: 2024,
  S: 2025,
  T: 2026,
  V: 2027,
  W: 2028,
  X: 1999,
  Y: 2000,
  "1": 2001,
  "2": 2002,
  "3": 2003,
  "4": 2004,
  "5": 2005,
  "6": 2006,
  "7": 2007,
  "8": 2008,
  "9": 2009,
};

function makeDisplayName(raw: string): string {
  const clean = raw.trim();
  if (!clean) return "";
  const upper = clean.toUpperCase();
  if (upper === "BMW") return "BMW";
  if (upper === "MERCEDES-BENZ") return "Mercedes-Benz";
  if (upper === "LAND ROVER") return "Land Rover";
  if (upper === "MINI") return "MINI";
  if (upper === "GMC") return "GMC";
  return clean
    .toLowerCase()
    .split(/\s+/)
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");
}

export function decodeVinLocal(rawVin: string): DecodedVinResult | null {
  const vin = normalizeChassis(rawVin);
  if (!vin) return null;
  const demo = demoVehicles[vin];
  if (demo) {
    return {
      ...demo,
      vin,
      source: "Local demo match",
      detailsSource: "Local demo match",
    };
  }
  if (vin.length < 10) return null;
  const wmi3 = vin.slice(0, 3);
  const wmi2 = vin.slice(0, 2);
  const make = wmiMakes[wmi3] ?? wmi2Makes[wmi2];
  if (!make) return null;
  const year = yearCodes[vin.charAt(9)] ?? 0;
  const plantCountry = wmiRegions[vin.charAt(0)];
  return {
    vin,
    make,
    model: "",
    year,
    engine: "",
    source: "VIN WMI Estimate",
    detailsSource: "VIN WMI Estimate",
    ...(plantCountry ? { plantCountry } : {}),
  };
}

function formatEngine(row: Record<string, string | undefined>): string {
  const disp = Number(row["DisplacementL"] ?? "");
  const dispText = Number.isFinite(disp) && disp > 0 ? `${disp.toFixed(1)}L` : "";
  const cyl = row["EngineCylinders"]?.trim();
  const cylText = cyl
    ? cyl === "4"
      ? "I4"
      : cyl === "6"
        ? "V6"
        : cyl === "8"
          ? "V8"
          : `${cyl}-cyl`
    : "";
  const fuelRaw = row["FuelTypePrimary"]?.trim() ?? "";
  const fuel = /electric/i.test(fuelRaw)
    ? "Electric"
    : /diesel/i.test(fuelRaw)
      ? "Diesel"
      : /gasoline|petrol/i.test(fuelRaw)
        ? "Petrol"
        : /hybrid/i.test(fuelRaw)
          ? "Hybrid"
          : fuelRaw;
  if (fuel === "Electric" && !dispText) return "Electric";
  return [dispText, cylText, fuel].filter(Boolean).join(" ").trim();
}

export async function decodeVin(
  rawVin: string,
  signal?: AbortSignal,
): Promise<DecodedVinResult | null> {
  const vin = normalizeChassis(rawVin);
  if (!vin) return null;
  const demo = demoVehicles[vin];
  if (demo) {
    return {
      ...demo,
      vin,
      source: "Local demo match",
      detailsSource: "Local demo match",
    };
  }

  const localFallback = decodeVinLocal(vin);
  if (vin.length !== 17) return localFallback;

  try {
    const response = await fetch(
      `https://vpic.nhtsa.dot.gov/api/vehicles/DecodeVinValues/${encodeURIComponent(vin)}?format=json`,
      signal ? { signal } : undefined,
    );
    if (!response.ok) return localFallback;
    const payload = (await response.json()) as { Results?: Record<string, string>[] };
    const row = payload.Results?.[0];
    if (!row) return localFallback;

    const make = makeDisplayName(row["Make"] ?? "") || localFallback?.make || "";
    const model = (row["Model"] ?? "").trim();
    const yearParsed = Number(row["ModelYear"] ?? "");
    const year =
      Number.isFinite(yearParsed) && yearParsed >= 1950 && yearParsed <= 2030
        ? yearParsed
        : (localFallback?.year ?? 0);
    const engine = formatEngine(row);
    const bodyClass = (row["BodyClass"] ?? "").trim();
    const driveType = (row["DriveType"] ?? "").trim();
    const fuelType = (row["FuelTypePrimary"] ?? "").trim();
    const plantCountry = (row["PlantCountry"] ?? "").trim() || localFallback?.plantCountry || "";

    if (!make) return localFallback;

    return {
      vin,
      make,
      model,
      year,
      engine,
      source: "Live VIN Registry",
      detailsSource: "Live VIN Registry",
      ...(bodyClass ? { bodyClass } : {}),
      ...(driveType ? { driveType } : {}),
      ...(fuelType ? { fuelType } : {}),
      ...(plantCountry ? { plantCountry } : {}),
    };
  } catch (error) {
    if (error instanceof DOMException && error.name === "AbortError") throw error;
    return localFallback;
  }
}
