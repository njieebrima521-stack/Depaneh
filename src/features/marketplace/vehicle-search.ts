import type { DemoState, Product, Vehicle } from "./data";
import { publicProduct } from "./operations";

export const vehicleModels: Record<string, string[]> = {
  "Mercedes-Benz": [
    "A-Class",
    "B-Class",
    "C-Class",
    "CLA",
    "CLS",
    "E-Class",
    "G-Class",
    "GLA",
    "GLB",
    "GLC",
    "GLE",
    "GLS",
    "ML-Class",
    "GL-Class",
    "R-Class",
    "S-Class",
    "SL",
    "SLC",
    "Sprinter",
    "V-Class",
    "Vito",
  ],
  BMW: [
    "1 Series",
    "2 Series",
    "3 Series",
    "4 Series",
    "5 Series",
    "6 Series",
    "7 Series",
    "8 Series",
    "X1",
    "X2",
    "X3",
    "X4",
    "X5",
    "X6",
    "X7",
    "Z4",
    "M2",
    "M3",
    "M4",
    "M5",
    "i3",
    "i4",
    "iX",
  ],
  Audi: [
    "A1",
    "A3",
    "A4",
    "A5",
    "A6",
    "A7",
    "A8",
    "Q2",
    "Q3",
    "Q5",
    "Q7",
    "Q8",
    "S3",
    "S4",
    "S5",
    "RS6",
    "TT",
    "R8",
    "e-tron",
  ],
  Toyota: [
    "Hilux",
    "Corolla",
    "Camry",
    "RAV4",
    "Land Cruiser",
    "Prado",
    "Fortuner",
    "Yaris",
    "Highlander",
    "Tacoma",
    "Tundra",
    "Avensis",
    "Auris",
    "Prius",
    "C-HR",
    "HiAce",
    "Sienna",
    "4Runner",
    "Venza",
    "Supra",
  ],
  Lexus: ["IS", "ES", "GS", "LS", "NX", "RX", "GX", "LX", "UX", "LC"],
  Nissan: [
    "Navara",
    "Patrol",
    "Qashqai",
    "X-Trail",
    "Sentra",
    "Altima",
    "Maxima",
    "Pathfinder",
    "Frontier",
    "Rogue",
    "Murano",
    "Juke",
    "Kicks",
    "Versa",
    "Tiida",
    "Sunny",
    "GT-R",
  ],
  Honda: [
    "Civic",
    "Accord",
    "CR-V",
    "HR-V",
    "Pilot",
    "Passport",
    "Fit",
    "Jazz",
    "City",
    "Odyssey",
    "Ridgeline",
    "Element",
  ],
  Hyundai: [
    "Tucson",
    "Santa Fe",
    "Elantra",
    "Sonata",
    "Accent",
    "Kona",
    "Palisade",
    "i10",
    "i20",
    "i30",
    "Creta",
    "Venue",
    "Staria",
    "H-1",
  ],
  Kia: [
    "Sportage",
    "Sorento",
    "Seltos",
    "Rio",
    "Optima",
    "K5",
    "Forte",
    "Cerato",
    "Picanto",
    "Soul",
    "Telluride",
    "Carnival",
    "Stinger",
    "EV6",
  ],
  Volkswagen: [
    "Golf",
    "Jetta",
    "Passat",
    "Polo",
    "Tiguan",
    "Touareg",
    "Amarok",
    "Caddy",
    "Transporter",
    "Arteon",
    "Atlas",
    "T-Roc",
    "ID.4",
  ],
  Porsche: ["911", "Cayenne", "Macan", "Panamera", "Taycan", "Boxster", "Cayman"],
  "Land Rover": [
    "Range Rover",
    "Range Rover Sport",
    "Range Rover Evoque",
    "Range Rover Velar",
    "Discovery",
    "Discovery Sport",
    "Defender",
    "Freelander",
  ],
  Ford: [
    "Ranger",
    "F-150",
    "F-250",
    "Mustang",
    "Explorer",
    "Escape",
    "Edge",
    "Focus",
    "Fiesta",
    "Bronco",
    "Expedition",
    "Transit",
    "Everest",
  ],
  Mitsubishi: [
    "L200",
    "Pajero",
    "Pajero Sport",
    "Outlander",
    "ASX",
    "Eclipse Cross",
    "Lancer",
    "Mirage",
    "Montero",
    "Triton",
  ],
  Mazda: ["CX-3", "CX-30", "CX-5", "CX-9", "Mazda2", "Mazda3", "Mazda6", "BT-50", "MX-5"],
  Subaru: ["Outback", "Forester", "Crosstrek", "Impreza", "Legacy", "WRX", "BRZ"],
  Volvo: ["XC40", "XC60", "XC90", "S60", "S90", "V60", "V90"],
  Peugeot: [
    "206",
    "207",
    "208",
    "307",
    "308",
    "407",
    "408",
    "508",
    "2008",
    "3008",
    "5008",
    "Partner",
    "Boxer",
  ],
  Renault: [
    "Clio",
    "Megane",
    "Laguna",
    "Captur",
    "Kadjar",
    "Koleos",
    "Duster",
    "Logan",
    "Sandero",
    "Kangoo",
    "Master",
  ],
  Chevrolet: [
    "Silverado",
    "Colorado",
    "Tahoe",
    "Suburban",
    "Equinox",
    "Traverse",
    "Malibu",
    "Cruze",
    "Camaro",
    "Spark",
    "Trailblazer",
  ],
  Jeep: ["Wrangler", "Grand Cherokee", "Cherokee", "Compass", "Renegade", "Gladiator"],
  Isuzu: ["D-Max", "MU-X", "Trooper", "NPR"],
  Suzuki: ["Swift", "Vitara", "Grand Vitara", "Jimny", "SX4", "Alto", "Ertiga", "Baleno"],
};

export const engineOptions = [
  "1.2L Petrol",
  "1.4L Turbo Petrol",
  "1.5L Turbo Petrol",
  "1.6L Petrol",
  "1.6L Diesel",
  "1.8L Petrol",
  "2.0L Petrol",
  "2.0L Turbo Petrol",
  "2.0L Diesel",
  "2.2L Diesel",
  "2.4L Petrol",
  "2.5L Petrol",
  "2.5L Diesel",
  "2.5L Hybrid",
  "2.8L Diesel",
  "3.0L Turbo Petrol",
  "3.0L V6 Diesel",
  "3.0L V6 Petrol",
  "3.5L V6 Petrol",
  "4.0L V8 Petrol",
  "4.5L V8 Diesel",
  "Electric",
];

// Explicitly fictional local lookup, used offline alongside the live NHTSA vPIC decoder in vin-decoder.ts.
export const demoVehicles: Record<string, Vehicle> = {
  JT123456789012345: { make: "Toyota", model: "Hilux", year: 2018, engine: "2.8L Diesel" },
};

export function normalizeChassis(value: string) {
  return value.trim().toUpperCase();
}

export function chassisError(value: string) {
  const vin = normalizeChassis(value);
  if (!vin) return "";
  if (vin.length < 5 || vin.length > 30)
    return "Enter 5–30 characters. Short chassis/frame numbers are accepted.";
  if (!/^[A-Z0-9]+(?:-[A-Z0-9]+)*$/.test(vin))
    return "Use letters, numbers and separating hyphens only; no spaces or special characters.";
  return "";
}

export type PartFilters = {
  q?: string;
  category?: string;
  vin?: string;
  make?: string;
  year?: string;
  model?: string;
  engine?: string;
  condition?: string;
  location?: string;
  sellerType?: string;
  available?: string;
  saved?: string;
  fits?: string;
  sort?: string;
};

const same = (a: string, b: string) => a.trim().toLowerCase() === b.trim().toLowerCase();

export function matchesVehicle(p: Product, f: PartFilters): boolean {
  const matches = (c: { make: string; model: string; engine: string; from: number; to: number }) =>
    (!f.make || !c.make || same(c.make, f.make)) &&
    (!f.model || !c.model || same(c.model, f.model)) &&
    (!f.year || !c.from || !c.to || (Number(f.year) >= c.from && Number(f.year) <= c.to)) &&
    (!f.engine || !c.engine || same(c.engine, f.engine));
  if (p.compatibility?.length)
    return p.compatibility.some((c) => matches({ ...c, from: c.year, to: c.year }));
  return matches(p);
}

export function filterParts(s: DemoState, f: PartFilters): Product[] {
  const known = !chassisError(f.vin ?? "")
    ? demoVehicles[normalizeChassis(f.vin ?? "")]
    : undefined;
  const vehicleFilters = {
    ...f,
    ...(known
      ? { make: known.make, model: known.model, year: String(known.year), engine: known.engine }
      : {}),
  };
  // Conflicting manual filters must never silently overwrite the known local vehicle.
  if (
    known &&
    ((f.make && !same(f.make, known.make)) ||
      (f.model && !same(f.model, known.model)) ||
      (f.year && Number(f.year) !== known.year) ||
      (f.engine && !same(f.engine, known.engine)))
  )
    return [];
  return s.products
    .filter((p) => {
      const location = [
        p.region,
        p.area,
        p.location,
        s.dealers.find((d) => d.id === p.dealerId || d.name === p.seller)?.location,
      ]
        .filter(Boolean)
        .join(" ");
      const searchable =
        `${p.name} ${p.part} ${p.oem} ${p.make} ${p.model} ${p.category}`.toLowerCase();
      return (
        publicProduct(s, p) &&
        (!f.q ||
          f.q
            .trim()
            .toLowerCase()
            .split(/\s+/)
            .every((word) => searchable.includes(word))) &&
        (!f.category || f.category === "All" || p.category === f.category) &&
        (!f.condition || p.condition === f.condition) &&
        (!f.sellerType || (p.sellerType ?? "Verified Dealer") === f.sellerType) &&
        (!f.location || location.toLowerCase().includes(f.location.trim().toLowerCase())) &&
        (f.available !== "yes" || p.stock > 0) &&
        (f.saved !== "yes" || !!s.saved?.includes(p.id)) &&
        matchesVehicle(p, vehicleFilters) &&
        (f.fits !== "yes" ||
          !s.vehicle ||
          matchesVehicle(p, {
            make: s.vehicle.make,
            model: s.vehicle.model,
            year: String(s.vehicle.year),
            engine: s.vehicle.engine,
          }))
      );
    })
    .sort((a, b) =>
      f.sort === "Price: low to high"
        ? a.price - b.price
        : f.sort === "Price: high to low"
          ? b.price - a.price
          : 0,
    );
}

export function incompleteCompatibility(p: Product) {
  return p.compatibility?.length
    ? p.compatibility.some((c) => !c.make || !c.model || !c.year || !c.engine)
    : !p.make || !p.model || !p.from || !p.to || !p.engine;
}
