import { partImages } from "./media";

export const categories = [
  "Engine Parts",
  "Braking System",
  "Suspension",
  "Electrical",
  "Transmission",
  "Cooling System",
  "Filters",
  "Body Parts",
  "Steering",
  "Lighting",
  "Other Parts",
];

export type Product = {
  id: string;
  name: string;
  part: string;
  oem: string;
  category: string;
  price: number;
  stock: number;
  condition: string;
  make: string;
  model: string;
  from: number;
  to: number;
  engine: string;
  seller: string;
  dealerId?: string;
  sellerId?: string;
  sellerType?: string;
  images?: string[];
  compatibility?: { make: string; model: string; year: number; engine: string }[];
  negotiable?: boolean;
  region?: string;
  area?: string;
  location?: string;
  landmark?: string;
  directions?: string;
  rejectionReason?: string;
  reported?: string;
  image: string;
  published: boolean;
  moderation: string;
  description: string;
};

// Original six flagship listings kept at indices 0–5 for compatibility with existing orders and tests.
const baseRows = [
  [
    "turbo",
    "Greddy Turbo T88",
    "GT-88021",
    "17201-0L040",
    "Engine Parts",
    18500,
    8,
    "Toyota",
    "Hilux",
    2018,
    2022,
    "2.8L Diesel",
    "Njie Auto Parts",
    partImages.turbo,
  ],
  [
    "brakes",
    "Brembo Brake Disc & Pads",
    "BR-09241",
    "43512-0K060",
    "Braking System",
    4250,
    24,
    "Toyota",
    "Hilux",
    2016,
    2023,
    "2.8L Diesel",
    "Banjul Auto Spares",
    partImages.brakes,
  ],
  [
    "alternator",
    "Denso Alternator 12V",
    "DN-10421",
    "27060-0L090",
    "Electrical",
    6800,
    6,
    "Toyota",
    "Corolla",
    2014,
    2020,
    "1.8L Petrol",
    "Sowe Motors",
    partImages.alternator,
  ],
  [
    "suspension",
    "KYB Excel-G Shock Absorbers",
    "KY-34902",
    "48510-09S30",
    "Suspension",
    5500,
    12,
    "Mercedes-Benz",
    "C-Class",
    2015,
    2021,
    "2.0L Petrol",
    "Njie Auto Parts",
    partImages.suspension,
  ],
  [
    "filter",
    "K&N Performance Air Filter",
    "KN-33214",
    "17801-0L040",
    "Filters",
    1850,
    30,
    "Toyota",
    "Hilux",
    2018,
    2022,
    "2.8L Diesel",
    "Banjul Auto Spares",
    partImages.filter,
  ],
  [
    "radiator",
    "Denso Engine Radiator",
    "DN-16400",
    "16400-0L350",
    "Cooling System",
    7200,
    5,
    "Nissan",
    "Navara",
    2016,
    2022,
    "2.5L Diesel",
    "Sowe Motors",
    partImages.radiator,
  ],
] as const;

type CatalogSeed = {
  id: string;
  name: string;
  part: string;
  oem: string;
  category: string;
  price: number;
  stock: number;
  condition?: string;
  make: string;
  model: string;
  from: number;
  to: number;
  engine: string;
  seller: string;
  image: string;
  description: string;
};

const catalogSeeds: CatalogSeed[] = [
  // Mercedes-Benz
  {
    id: "mb-cclass-brakes",
    name: "Mercedes-Benz Ceramic Brake Kit (Front)",
    part: "MB-BRK-205",
    oem: "A0004209500",
    category: "Braking System",
    price: 8900,
    stock: 14,
    make: "Mercedes-Benz",
    model: "C-Class",
    from: 2015,
    to: 2024,
    engine: "2.0L Turbo Petrol",
    seller: "Njie Auto Parts",
    image: partImages.brakes,
    description:
      "Ventilated cross-drilled front brake rotors paired with low-dust ceramic brake pads and wear sensor for W205/W206 C-Class models. Balanced for crisp stopping power and minimal noise.",
  },
  {
    id: "mb-eclass-turbo",
    name: "Mercedes-Benz M274 Turbocharger Assembly",
    part: "MB-TRB-213",
    oem: "A2740903580",
    category: "Engine Parts",
    price: 29500,
    stock: 4,
    make: "Mercedes-Benz",
    model: "E-Class",
    from: 2016,
    to: 2023,
    engine: "2.0L Turbo Petrol",
    seller: "Sowe Motors",
    image: partImages.turbo,
    description:
      "Complete twin-scroll turbocharger with integrated wastegate actuator and mounting gasket kit. Pressure-tested and factory balanced for smooth low-end boost on E200/E300 engines.",
  },
  {
    id: "mb-gle-air-strut",
    name: "Mercedes-Benz AIRMATIC Front Suspension Strut",
    part: "MB-SUS-166",
    oem: "A1663201313",
    category: "Suspension",
    price: 24800,
    stock: 6,
    make: "Mercedes-Benz",
    model: "GLE",
    from: 2016,
    to: 2024,
    engine: "3.0L V6 Diesel",
    seller: "Njie Auto Parts",
    image: partImages.suspension,
    description:
      "Heavy-duty adaptive air suspension strut with multi-ply rubber bellows, solenoid damping valve, and top mount. Restores factory ride height and cornering stability.",
  },
  {
    id: "mb-sclass-alternator",
    name: "Bosch 180A Alternator (Mercedes-Benz S-Class)",
    part: "BS-ALT-222",
    oem: "A0009061202",
    category: "Electrical",
    price: 16400,
    stock: 5,
    make: "Mercedes-Benz",
    model: "S-Class",
    from: 2014,
    to: 2022,
    engine: "3.0L Turbo Petrol",
    seller: "Banjul Auto Spares",
    image: partImages.alternator,
    description:
      "High-output 12V 180A alternator featuring an overrunning decoupler pulley and precision voltage regulator engineered for high-demand electronics on S-Class sedans.",
  },
  {
    id: "mb-glc-radiator",
    name: "Mercedes-Benz Aluminum Cooling Radiator",
    part: "MB-RAD-253",
    oem: "A0995000403",
    category: "Cooling System",
    price: 11200,
    stock: 7,
    make: "Mercedes-Benz",
    model: "GLC",
    from: 2016,
    to: 2023,
    engine: "2.0L Turbo Petrol",
    seller: "Sowe Motors",
    image: partImages.radiator,
    description:
      "Direct-fit brazed aluminum radiator core with high-efficiency cooling fins and reinforced polymer end tanks for reliable heat dissipation in tropical climates.",
  },
  {
    id: "mb-sprinter-filters",
    name: "Mercedes-Benz Sprinter Full Filter Service Kit",
    part: "MB-FLT-907",
    oem: "A6541801100",
    category: "Filters",
    price: 4600,
    stock: 19,
    make: "Mercedes-Benz",
    model: "Sprinter",
    from: 2018,
    to: 2025,
    engine: "2.2L Diesel",
    seller: "Banjul Auto Spares",
    image: partImages.filter,
    description:
      "Complete maintenance bundle containing engine oil filter with O-rings, pleated air filter element, fuel water separator filter, and activated-carbon cabin filter.",
  },
  {
    id: "mb-gclass-trans-kit",
    name: "Mercedes-Benz 9G-TRONIC Transmission Service Kit",
    part: "MB-TRN-725",
    oem: "A7252703707",
    category: "Transmission",
    price: 12900,
    stock: 8,
    make: "Mercedes-Benz",
    model: "G-Class",
    from: 2018,
    to: 2024,
    engine: "4.0L V8 Petrol",
    seller: "Njie Auto Parts",
    image: partImages.engine,
    description:
      "Molded transmission oil pan with integrated dual-stage filter, gasket, overflow pipe, and replacement drain bolts for smooth 9-speed automatic shifting.",
  },
  {
    id: "mb-aclass-steering",
    name: "Mercedes-Benz Electric Power Steering Tie Rod Pair",
    part: "MB-STR-177",
    oem: "A1773301500",
    category: "Steering",
    price: 5400,
    stock: 11,
    make: "Mercedes-Benz",
    model: "A-Class",
    from: 2018,
    to: 2024,
    engine: "1.4L Turbo Petrol",
    seller: "Banjul Auto Spares",
    image: partImages.suspension,
    description:
      "Inner and outer tie-rod end kit forged from heat-treated chromoly steel with sealed dust boots for precise steering response and long service life.",
  },
  {
    id: "mb-cclass-headlight",
    name: "Mercedes-Benz Multibeam LED Headlight Module",
    part: "MB-LGT-205",
    oem: "A2059067303",
    category: "Lighting",
    price: 21500,
    stock: 3,
    make: "Mercedes-Benz",
    model: "C-Class",
    from: 2015,
    to: 2021,
    engine: "2.0L Petrol",
    seller: "Sowe Motors",
    image: partImages.alternator,
    description:
      "Replacement high-output LED headlamp control ballast and projector assembly with daytime running light signature. Plug-and-play electrical harness.",
  },
  {
    id: "mb-eclass-grille",
    name: "Mercedes-Benz AMG Diamond Front Grille",
    part: "MB-BDY-213",
    oem: "A2138800583",
    category: "Body Parts",
    price: 9800,
    stock: 6,
    make: "Mercedes-Benz",
    model: "E-Class",
    from: 2017,
    to: 2023,
    engine: "2.0L Diesel",
    seller: "Njie Auto Parts",
    image: partImages.engine,
    description:
      "Gloss-black ABS front bumper radiator grille with chrome louvers and integrated front camera bracket mount. Direct factory clip fitment.",
  },

  // BMW
  {
    id: "bmw-3series-brakes",
    name: "BMW M-Sport Cross-Drilled Brake Rotors & Pads",
    part: "BM-BRK-G20",
    oem: "34116889570",
    category: "Braking System",
    price: 10500,
    stock: 10,
    make: "BMW",
    model: "3 Series",
    from: 2018,
    to: 2025,
    engine: "2.0L Turbo Petrol",
    seller: "Njie Auto Parts",
    image: partImages.brakes,
    description:
      "High-carbon vented front rotors with low-metallic ceramic pads and electronic wear sensor for F30/G20 3 Series. Designed for fade-free stopping.",
  },
  {
    id: "bmw-5series-waterpump",
    name: "BMW Electric Water Pump & Thermostat Kit",
    part: "BM-CLG-G30",
    oem: "11518635089",
    category: "Cooling System",
    price: 13800,
    stock: 7,
    make: "BMW",
    model: "5 Series",
    from: 2016,
    to: 2023,
    engine: "3.0L Turbo Petrol",
    seller: "Sowe Motors",
    image: partImages.radiator,
    description:
      "Complete electric coolant pump, mapped thermostat housing, aluminum mounting bolts, and coolant temperature gasket to prevent overheating on B58/N55 engines.",
  },
  {
    id: "bmw-x5-coilover",
    name: "BMW X5 Heavy-Duty Gas Strut & Spring Set",
    part: "BM-SUS-G05",
    oem: "31316879285",
    category: "Suspension",
    price: 18900,
    stock: 6,
    make: "BMW",
    model: "X5",
    from: 2017,
    to: 2024,
    engine: "3.0L V6 Diesel",
    seller: "Njie Auto Parts",
    image: partImages.suspension,
    description:
      "Matched pair of twin-tube pressurized gas struts with progressive steel coil springs and upper mount bushings engineered for SUV load stability.",
  },
  {
    id: "bmw-3series-coils",
    name: "BMW Ignition Coil & Alternator Maintenance Pack",
    part: "BM-ELC-N20",
    oem: "12138616153",
    category: "Electrical",
    price: 11400,
    stock: 9,
    make: "BMW",
    model: "3 Series",
    from: 2013,
    to: 2021,
    engine: "2.0L Turbo Petrol",
    seller: "Banjul Auto Spares",
    image: partImages.alternator,
    description:
      "Set of 4 OEM-spec direct ignition coils paired with a regulated 12V charging alternator pulley kit to eliminate misfires and stabilize voltage.",
  },
  {
    id: "bmw-x3-turbo",
    name: "BMW B48 TwinPower Turbocharger",
    part: "BM-TRB-G01",
    oem: "11658643129",
    category: "Engine Parts",
    price: 31200,
    stock: 3,
    make: "BMW",
    model: "X3",
    from: 2018,
    to: 2024,
    engine: "2.0L Turbo Petrol",
    seller: "Sowe Motors",
    image: partImages.turbo,
    description:
      "Precision twin-scroll turbocharger complete with electronic wastegate, stainless steel oil feed line, and copper crush washers for BMW X3 sDrive/xDrive models.",
  },
  {
    id: "bmw-7series-trans",
    name: "ZF 8HP Automatic Transmission Pan & Filter Kit",
    part: "BM-TRN-8HP",
    oem: "24118612901",
    category: "Transmission",
    price: 8200,
    stock: 12,
    make: "BMW",
    model: "7 Series",
    from: 2016,
    to: 2023,
    engine: "3.0L Turbo Petrol",
    seller: "Banjul Auto Spares",
    image: partImages.engine,
    description:
      "Genuine-style ZF 8-speed oil pan with integrated suction filter, perimeter gasket, and 13 torque-to-yield aluminum pan bolts.",
  },
  {
    id: "bmw-m3-filters",
    name: "BMW M-Series High-Flow Engine & Cabin Filter Kit",
    part: "BM-FLT-G80",
    oem: "13718075827",
    category: "Filters",
    price: 3900,
    stock: 15,
    make: "BMW",
    model: "M3",
    from: 2015,
    to: 2024,
    engine: "3.0L Turbo Petrol",
    seller: "Njie Auto Parts",
    image: partImages.filter,
    description:
      "Washable dual intake air filter elements, synthetic oil filter cartridge, and dual-zone odor-blocking carbon cabin filters.",
  },
  {
    id: "bmw-x6-steering",
    name: "BMW Lower Control Arm & Tie Rod Assembly",
    part: "BM-STR-F16",
    oem: "31126855741",
    category: "Steering",
    price: 9600,
    stock: 8,
    make: "BMW",
    model: "X6",
    from: 2015,
    to: 2023,
    engine: "3.0L V6 Diesel",
    seller: "Sowe Motors",
    image: partImages.suspension,
    description:
      "Forged aluminum thrust arm with hydro-bushing and ball joint engineered to cure front-end vibration under braking and restore razor-sharp steering.",
  },
  {
    id: "bmw-5series-headlight",
    name: "BMW Adaptive LED Headlamp Assembly",
    part: "BM-LGT-G30",
    oem: "63117214939",
    category: "Lighting",
    price: 24500,
    stock: 2,
    make: "BMW",
    model: "5 Series",
    from: 2017,
    to: 2023,
    engine: "2.0L Diesel",
    seller: "Banjul Auto Spares",
    image: partImages.alternator,
    description:
      "Adaptive LED headlight housing with angel-eye DRL rings, polycarbonate UV-coated lens, and cornering light electronics.",
  },

  // Audi
  {
    id: "audi-a4-turbo",
    name: "Audi EA888 2.0 TFSI Turbocharger Kit",
    part: "AU-TRB-B9",
    oem: "06L145722G",
    category: "Engine Parts",
    price: 26800,
    stock: 5,
    make: "Audi",
    model: "A4",
    from: 2016,
    to: 2024,
    engine: "2.0L Turbo Petrol",
    seller: "Sowe Motors",
    image: partImages.turbo,
    description:
      "Direct bolt-on turbocharger assembly for Audi A4 B9 2.0 TFSI with actuator, oil return pipe, and multi-layer steel exhaust manifold gasket.",
  },
  {
    id: "audi-q7-brakes",
    name: "Audi Q7 Heavy-Duty Ventilated Brake Kit",
    part: "AU-BRK-4M",
    oem: "4M0615301AN",
    category: "Braking System",
    price: 12400,
    stock: 9,
    make: "Audi",
    model: "Q7",
    from: 2016,
    to: 2024,
    engine: "3.0L V6 Diesel",
    seller: "Njie Auto Parts",
    image: partImages.brakes,
    description:
      "Oversized 375mm coated brake rotors with quiet ceramic friction pads and wear indicator sensors engineered for heavy luxury SUVs.",
  },
  {
    id: "audi-a6-control-arm",
    name: "Audi Multi-Link Front Suspension Arm Kit (8-Piece)",
    part: "AU-SUS-C8",
    oem: "4K0407151A",
    category: "Suspension",
    price: 15600,
    stock: 7,
    make: "Audi",
    model: "A6",
    from: 2015,
    to: 2023,
    engine: "2.0L Turbo Petrol",
    seller: "Banjul Auto Spares",
    image: partImages.suspension,
    description:
      "Complete upper and lower forged aluminum control arm set with pressed rubber bushings, sway bar links, and grade-10.9 mounting hardware.",
  },
  {
    id: "audi-q5-radiator",
    name: "Audi Q5 Cooling Radiator & Dual Fan Shroud",
    part: "AU-RAD-FY",
    oem: "80A121251A",
    category: "Cooling System",
    price: 11800,
    stock: 6,
    make: "Audi",
    model: "Q5",
    from: 2017,
    to: 2024,
    engine: "2.0L Turbo Petrol",
    seller: "Sowe Motors",
    image: partImages.radiator,
    description:
      "Aluminum crossflow radiator paired with brushless electric cooling fan shroud and control relay module for dependable city traffic cooling.",
  },
  {
    id: "audi-a3-alternator",
    name: "Valeo 140A Alternator (Audi A3)",
    part: "AU-ALT-8V",
    oem: "06J903023C",
    category: "Electrical",
    price: 8900,
    stock: 8,
    make: "Audi",
    model: "A3",
    from: 2014,
    to: 2022,
    engine: "1.4L Turbo Petrol",
    seller: "Banjul Auto Spares",
    image: partImages.alternator,
    description:
      "Precision remanufactured-grade 140A alternator featuring quiet bearings, freewheel clutch pulley, and integrated LIN-bus voltage regulator.",
  },
  {
    id: "audi-a4-dsg-kit",
    name: "Audi S-Tronic / DSG Dual-Clutch Filter & Seal Kit",
    part: "AU-TRN-DL382",
    oem: "0CK325121D",
    category: "Transmission",
    price: 6700,
    stock: 11,
    make: "Audi",
    model: "A4",
    from: 2016,
    to: 2024,
    engine: "2.0L Turbo Petrol",
    seller: "Njie Auto Parts",
    image: partImages.engine,
    description:
      "Complete 7-speed S-Tronic transmission service kit including three cartridge filters, aluminum drain plug washers, and molded sump gasket.",
  },
  {
    id: "audi-q3-filters",
    name: "Audi Q3 Engine Air, Oil & Cabin Filter Set",
    part: "AU-FLT-F3",
    oem: "5Q0129620B",
    category: "Filters",
    price: 3100,
    stock: 22,
    make: "Audi",
    model: "Q3",
    from: 2015,
    to: 2024,
    engine: "1.4L Turbo Petrol",
    seller: "Banjul Auto Spares",
    image: partImages.filter,
    description:
      "OEM-dimension filtration set trapping fine dust, pollen, and soot to protect turbocharged intake manifolds and interior air quality.",
  },

  // Toyota & Lexus
  {
    id: "toy-lc-suspension",
    name: "Old Man Emu Land Cruiser Shock & Spring Kit",
    part: "TY-SUS-LC200",
    oem: "48510-69415",
    category: "Suspension",
    price: 22400,
    stock: 6,
    make: "Toyota",
    model: "Land Cruiser",
    from: 2012,
    to: 2024,
    engine: "4.5L V8 Diesel",
    seller: "Njie Auto Parts",
    image: partImages.suspension,
    description:
      "Expedition-grade gas shock absorbers and heavy-load springs engineered for corrugated tracks, highway touring, and full cargo payloads.",
  },
  {
    id: "toy-prado-radiator",
    name: "Toyota Land Cruiser Prado Heavy-Duty Radiator",
    part: "TY-RAD-150",
    oem: "16400-30280",
    category: "Cooling System",
    price: 9800,
    stock: 9,
    make: "Toyota",
    model: "Prado",
    from: 2014,
    to: 2023,
    engine: "2.8L Diesel",
    seller: "Sowe Motors",
    image: partImages.radiator,
    description:
      "High-capacity dual-core aluminum radiator designed to keep D-4D diesel Prado engines cool in high ambient heat and off-road climbing.",
  },
  {
    id: "toy-camry-brakes",
    name: "Toyota Camry Front Brake Disc & Pad Set",
    part: "TY-BRK-XV70",
    oem: "43512-06150",
    category: "Braking System",
    price: 4950,
    stock: 18,
    make: "Toyota",
    model: "Camry",
    from: 2018,
    to: 2025,
    engine: "2.5L Petrol",
    seller: "Banjul Auto Spares",
    image: partImages.brakes,
    description:
      "Precision-machined ventilated rotors paired with copper-free ceramic brake pads and anti-squeal shims for silent daily commuting.",
  },
  {
    id: "toy-rav4-alternator",
    name: "Denso 130A Alternator (Toyota RAV4)",
    part: "TY-ALT-XA50",
    oem: "27060-25010",
    category: "Electrical",
    price: 7600,
    stock: 10,
    make: "Toyota",
    model: "RAV4",
    from: 2018,
    to: 2024,
    engine: "2.5L Hybrid",
    seller: "Sowe Motors",
    image: partImages.alternator,
    description:
      "Direct-fit charging assembly built with heat-resistant diodes, copper windings, and sealed bearings for dependable electrical output.",
  },
  {
    id: "toy-hilux-clutch",
    name: "Exedy Heavy-Duty Clutch & Flywheel Kit (Hilux)",
    part: "TY-TRN-GUN",
    oem: "31250-0K280",
    category: "Transmission",
    price: 16200,
    stock: 7,
    make: "Toyota",
    model: "Hilux",
    from: 2016,
    to: 2024,
    engine: "2.8L Diesel",
    seller: "Njie Auto Parts",
    image: partImages.engine,
    description:
      "Complete pressure plate, organic friction disc, release bearing, and alignment tool engineered for towing and commercial Hilux fleets.",
  },
  {
    id: "toy-corolla-filters",
    name: "Toyota Corolla Complete Filter Tune-Up Kit",
    part: "TY-FLT-E210",
    oem: "17801-0T060",
    category: "Filters",
    price: 2100,
    stock: 40,
    make: "Toyota",
    model: "Corolla",
    from: 2014,
    to: 2025,
    engine: "1.8L Petrol",
    seller: "Banjul Auto Spares",
    image: partImages.filter,
    description:
      "Includes engine oil filter, pleated engine air filter, and activated-carbon AC cabin filter for quick scheduled maintenance.",
  },
  {
    id: "toy-hiace-steering",
    name: "Toyota HiAce Power Steering Rack & Pinion",
    part: "TY-STR-H200",
    oem: "44200-26450",
    category: "Steering",
    price: 14500,
    stock: 4,
    make: "Toyota",
    model: "HiAce",
    from: 2010,
    to: 2022,
    engine: "2.5L Diesel",
    seller: "Sowe Motors",
    image: partImages.suspension,
    description:
      "Complete hydraulic rack and pinion assembly with inner tie rods and accordion bellows, leak-tested to restore effortless commercial steering.",
  },
  {
    id: "lex-rx-brakes",
    name: "Lexus RX350 Ceramic Brake Rotors & Pads",
    part: "LX-BRK-AL20",
    oem: "43512-48130",
    category: "Braking System",
    price: 8400,
    stock: 9,
    make: "Lexus",
    model: "RX",
    from: 2016,
    to: 2023,
    engine: "3.5L V6 Petrol",
    seller: "Njie Auto Parts",
    image: partImages.brakes,
    description:
      "Quiet, low-dust luxury SUV brake kit with rust-preventative zinc-coated hat finishes and stainless steel hardware clips.",
  },

  // Nissan & Honda
  {
    id: "nis-patrol-turbo",
    name: "Nissan Patrol Y62 High-Output Engine Intake & Turbo",
    part: "NS-TRB-Y62",
    oem: "14411-1CA0A",
    category: "Engine Parts",
    price: 27400,
    stock: 3,
    make: "Nissan",
    model: "Patrol",
    from: 2014,
    to: 2023,
    engine: "3.0L V6 Diesel",
    seller: "Njie Auto Parts",
    image: partImages.turbo,
    description:
      "High-flow intake manifold and precision turbocharger cartridge kit built for maximum durability across long highway and desert runs.",
  },
  {
    id: "nis-xtrail-suspension",
    name: "Nissan X-Trail Front Strut & Mount Pair",
    part: "NS-SUS-T32",
    oem: "E4302-4BA0A",
    category: "Suspension",
    price: 6900,
    stock: 11,
    make: "Nissan",
    model: "X-Trail",
    from: 2014,
    to: 2022,
    engine: "2.5L Petrol",
    seller: "Banjul Auto Spares",
    image: partImages.suspension,
    description:
      "Complete loaded front MacPherson strut assemblies with pre-installed coil springs, bump stops, and bearing plates.",
  },
  {
    id: "hon-civic-brakes",
    name: "Honda Civic Performance Brake Rotor & Pad Kit",
    part: "HN-BRK-FC",
    oem: "45251-TBA-A00",
    category: "Braking System",
    price: 4600,
    stock: 16,
    make: "Honda",
    model: "Civic",
    from: 2016,
    to: 2024,
    engine: "1.5L Turbo Petrol",
    seller: "Banjul Auto Spares",
    image: partImages.brakes,
    description:
      "Direct-fit cross-drilled front discs paired with low-noise ceramic pads offering crisp pedal modulation for daily and spirited driving.",
  },
  {
    id: "hon-crv-alternator",
    name: "Honda CR-V Alternator & Belt Tensioner Kit",
    part: "HN-ALT-RW",
    oem: "31100-5PA-A01",
    category: "Electrical",
    price: 7800,
    stock: 8,
    make: "Honda",
    model: "CR-V",
    from: 2017,
    to: 2024,
    engine: "1.5L Turbo Petrol",
    seller: "Sowe Motors",
    image: partImages.alternator,
    description:
      "OEM-matched alternator assembly supplied with a new EPDM serpentine drive belt and spring-loaded tensioner pulley.",
  },

  // Hyundai & Kia
  {
    id: "hyu-tucson-filters",
    name: "Hyundai Tucson 3-Piece Filter Service Kit",
    part: "HY-FLT-TL",
    oem: "28113-D3300",
    category: "Filters",
    price: 2400,
    stock: 28,
    make: "Hyundai",
    model: "Tucson",
    from: 2016,
    to: 2024,
    engine: "2.0L Petrol",
    seller: "Banjul Auto Spares",
    image: partImages.filter,
    description:
      "Complete oil, air, and cabin filtration bundle built to factory micron ratings for optimal fuel economy and engine longevity.",
  },
  {
    id: "hyu-santafe-radiator",
    name: "Hyundai Santa Fe Engine Cooling Radiator",
    part: "HY-RAD-TM",
    oem: "25310-S1100",
    category: "Cooling System",
    price: 8900,
    stock: 7,
    make: "Hyundai",
    model: "Santa Fe",
    from: 2018,
    to: 2024,
    engine: "2.2L Diesel",
    seller: "Sowe Motors",
    image: partImages.radiator,
    description:
      "Pressure-tested aluminum core radiator featuring integrated transmission fluid cooler lines for automatic SUV applications.",
  },
  {
    id: "kia-sportage-suspension",
    name: "Kia Sportage Front Shock & Sway Link Set",
    part: "KA-SUS-QL",
    oem: "54651-D9100",
    category: "Suspension",
    price: 6200,
    stock: 13,
    make: "Kia",
    model: "Sportage",
    from: 2016,
    to: 2024,
    engine: "2.0L Petrol",
    seller: "Njie Auto Parts",
    image: partImages.suspension,
    description:
      "Gas-charged replacement front struts bundled with heavy-duty stabilizer end links to eliminate clunking over uneven pavement.",
  },
  {
    id: "kia-sorento-brakes",
    name: "Kia Sorento Ceramic Brake Pad & Disc Bundle",
    part: "KA-BRK-MQ4",
    oem: "51712-P2000",
    category: "Braking System",
    price: 5800,
    stock: 11,
    make: "Kia",
    model: "Sorento",
    from: 2016,
    to: 2024,
    engine: "2.2L Diesel",
    seller: "Banjul Auto Spares",
    image: partImages.brakes,
    description:
      "Heavy-duty SUV rotor and ceramic pad kit designed for long pad life, clean wheels, and consistent braking when carrying passengers.",
  },

  // Volkswagen, Porsche & Land Rover
  {
    id: "vw-golf-turbo",
    name: "Volkswagen Golf GTI IS20 Turbocharger",
    part: "VW-TRB-MK7",
    oem: "06K145722H",
    category: "Engine Parts",
    price: 23500,
    stock: 4,
    make: "Volkswagen",
    model: "Golf",
    from: 2015,
    to: 2022,
    engine: "2.0L Turbo Petrol",
    seller: "Sowe Motors",
    image: partImages.turbo,
    description:
      "OEM-spec IS20 turbocharger assembly complete with diverter valve, wastegate actuator, and installation seal kit for MK7/MK8 Golf.",
  },
  {
    id: "vw-amarok-brakes",
    name: "Volkswagen Amarok V6 Front Brake Kit",
    part: "VW-BRK-2H",
    oem: "2H0615301C",
    category: "Braking System",
    price: 7600,
    stock: 9,
    make: "Volkswagen",
    model: "Amarok",
    from: 2016,
    to: 2024,
    engine: "3.0L V6 Diesel",
    seller: "Njie Auto Parts",
    image: partImages.brakes,
    description:
      "High-load pickup truck rotors and heavy-duty brake pads engineered for frequent towing and stop-and-go utility driving.",
  },
  {
    id: "por-cayenne-brakes",
    name: "Porsche Cayenne Performance Drilled Brake Kit",
    part: "PR-BRK-9Y0",
    oem: "9Y0615301F",
    category: "Braking System",
    price: 19800,
    stock: 3,
    make: "Porsche",
    model: "Cayenne",
    from: 2018,
    to: 2024,
    engine: "3.0L Turbo Petrol",
    seller: "Njie Auto Parts",
    image: partImages.brakes,
    description:
      "Two-piece cross-drilled high-carbon brake discs with precision ceramic compound pads and electronic pad wear sensors.",
  },
  {
    id: "lr-rangerover-air-sus",
    name: "Range Rover Front Air Suspension Strut",
    part: "LR-SUS-L405",
    oem: "LR034287",
    category: "Suspension",
    price: 26500,
    stock: 5,
    make: "Land Rover",
    model: "Range Rover",
    from: 2014,
    to: 2023,
    engine: "3.0L V6 Diesel",
    seller: "Sowe Motors",
    image: partImages.suspension,
    description:
      "Premium adaptive air shock strut with reinforced air spring sleeve designed for Range Rover and Range Rover Sport terrain-response systems.",
  },
  {
    id: "lr-defender-filters",
    name: "Land Rover Defender Expedition Filter Pack",
    part: "LR-FLT-L663",
    oem: "LR133455",
    category: "Filters",
    price: 4900,
    stock: 14,
    make: "Land Rover",
    model: "Defender",
    from: 2020,
    to: 2025,
    engine: "3.0L V6 Diesel",
    seller: "Banjul Auto Spares",
    image: partImages.filter,
    description:
      "Heavy-dust air intake filter, high-efficiency oil filter element, fuel filter, and cabin pollen filter prepared for tough road conditions.",
  },

  // Ford, Mitsubishi, Mazda, Subaru, Volvo, Peugeot, Renault, Chevrolet, Jeep, Isuzu, Suzuki
  {
    id: "frd-ranger-turbo",
    name: "Ford Ranger 2.2 / 3.2 TDCi Turbocharger",
    part: "FD-TRB-PX",
    oem: "FB3Q-6K682-AB",
    category: "Engine Parts",
    price: 21400,
    stock: 6,
    make: "Ford",
    model: "Ranger",
    from: 2015,
    to: 2023,
    engine: "2.2L Diesel",
    seller: "Njie Auto Parts",
    image: partImages.turbo,
    description:
      "Variable-geometry diesel turbocharger calibrated for strong low-rpm torque and towing reliability on Ford Ranger pickups.",
  },
  {
    id: "mit-l200-suspension",
    name: "Mitsubishi L200 Heavy-Duty Shocks & Bushings",
    part: "MT-SUS-KK",
    oem: "4062A085",
    category: "Suspension",
    price: 7400,
    stock: 10,
    make: "Mitsubishi",
    model: "L200",
    from: 2015,
    to: 2023,
    engine: "2.5L Diesel",
    seller: "Sowe Motors",
    image: partImages.suspension,
    description:
      "Rugged twin-tube shock absorbers with polyurethane eye bushings designed for high payload pickups and rough coastal tracks.",
  },
  {
    id: "maz-cx5-brakes",
    name: "Mazda CX-5 Front Brake Rotor & Pad Set",
    part: "MZ-BRK-KF",
    oem: "TK48-33-251",
    category: "Braking System",
    price: 5200,
    stock: 12,
    make: "Mazda",
    model: "CX-5",
    from: 2017,
    to: 2024,
    engine: "2.5L Petrol",
    seller: "Banjul Auto Spares",
    image: partImages.brakes,
    description:
      "Low-vibration coated rotors and smooth ceramic brake pads tailored to Mazda Skyactiv braking feel.",
  },
  {
    id: "sub-forester-alternator",
    name: "Subaru Forester 12V 110A Alternator",
    part: "SB-ALT-SK",
    oem: "23700-AA910",
    category: "Electrical",
    price: 8300,
    stock: 5,
    make: "Subaru",
    model: "Forester",
    from: 2016,
    to: 2023,
    engine: "2.5L Petrol",
    seller: "Sowe Motors",
    image: partImages.alternator,
    description:
      "Dependable charging alternator assembly with precision balanced rotor and sealed dual ball bearings for Boxer engine bays.",
  },
  {
    id: "vol-xc90-radiator",
    name: "Volvo XC90 Dual-Core Aluminum Radiator",
    part: "VL-RAD-SPA",
    oem: "31368082",
    category: "Cooling System",
    price: 13400,
    stock: 4,
    make: "Volvo",
    model: "XC90",
    from: 2016,
    to: 2024,
    engine: "2.0L Turbo Petrol",
    seller: "Njie Auto Parts",
    image: partImages.radiator,
    description:
      "OEM-grade cooling radiator with corrosion-resistant aluminum tubes and factory quick-connect hose couplers.",
  },
  {
    id: "peu-3008-filters",
    name: "Peugeot 3008 Full Maintenance Filter Kit",
    part: "PG-FLT-P84",
    oem: "9801363380",
    category: "Filters",
    price: 2950,
    stock: 17,
    make: "Peugeot",
    model: "3008",
    from: 2017,
    to: 2024,
    engine: "1.6L Diesel",
    seller: "Banjul Auto Spares",
    image: partImages.filter,
    description:
      "Fuel, oil, air, and cabin filtration bundle matching European PSA HDi diesel servicing specifications.",
  },
  {
    id: "ren-duster-body",
    name: "Renault Duster Front Bumper & Skid Plate Trim",
    part: "RN-BDY-HJD",
    oem: "620229596R",
    category: "Body Parts",
    price: 8600,
    stock: 5,
    make: "Renault",
    model: "Duster",
    from: 2016,
    to: 2024,
    engine: "1.6L Petrol",
    seller: "Sowe Motors",
    image: partImages.engine,
    description:
      "UV-stabilized textured bumper cover with silver lower skid guard insert ready for direct bolt-on installation.",
  },
  {
    id: "che-silverado-brakes",
    name: "Chevrolet Silverado Heavy-Duty Brake Kit",
    part: "CH-BRK-1500",
    oem: "84244209",
    category: "Braking System",
    price: 9400,
    stock: 7,
    make: "Chevrolet",
    model: "Silverado",
    from: 2016,
    to: 2024,
    engine: "4.0L V8 Petrol",
    seller: "Njie Auto Parts",
    image: partImages.brakes,
    description:
      "Severe-duty vented rotors and semi-metallic pads formulated for heavy payload towing and highway stopping stability.",
  },
  {
    id: "jeep-wrangler-lighting",
    name: "Jeep Wrangler 7-Inch Halo LED Headlight Pair",
    part: "JP-LGT-JL",
    oem: "68304178AB",
    category: "Lighting",
    price: 11800,
    stock: 8,
    make: "Jeep",
    model: "Wrangler",
    from: 2014,
    to: 2024,
    engine: "3.0L V6 Petrol",
    seller: "Banjul Auto Spares",
    image: partImages.alternator,
    description:
      "Waterproof IP67 die-cast aluminum LED projector headlamps with crisp cutoff beam, bright daytime halo, and plug-and-play adapters.",
  },
  {
    id: "isu-dmax-radiator",
    name: "Isuzu D-Max Diesel Cooling Radiator Assembly",
    part: "IS-RAD-RG",
    oem: "8-98170252-0",
    category: "Cooling System",
    price: 8400,
    stock: 8,
    make: "Isuzu",
    model: "D-Max",
    from: 2014,
    to: 2023,
    engine: "2.5L Diesel",
    seller: "Sowe Motors",
    image: partImages.radiator,
    description:
      "Commercial-grade brazed aluminum radiator engineered for dependable cooling performance under continuous utility loads.",
  },
  {
    id: "suz-vitara-other",
    name: "Suzuki Vitara Complete Timing Belt & Service Kit",
    part: "SZ-OTH-LY",
    oem: "12761-65J00",
    category: "Other Parts",
    price: 4300,
    stock: 15,
    make: "Suzuki",
    model: "Vitara",
    from: 2015,
    to: 2024,
    engine: "1.6L Petrol",
    seller: "Banjul Auto Spares",
    image: partImages.cooling,
    description:
      "All-in-one preventative service kit including ribbed timing belt, idler pulley, tensioner bearing, and fresh water pump gasket.",
  },
];

export const initialProducts: Product[] = [
  ...baseRows.map((r) => ({
    id: r[0],
    name: r[1],
    part: r[2],
    oem: r[3],
    category: r[4],
    price: r[5],
    stock: r[6],
    make: r[7],
    model: r[8],
    from: r[9],
    to: r[10],
    engine: r[11],
    seller: r[12],
    image: r[13],
    condition: "New",
    published: true,
    moderation: "Approved",
    description:
      "Precision-engineered for dependable performance. Quality inspected by the seller. Please confirm the part number and vehicle specification before purchasing.",
  })),
  ...catalogSeeds.map((seed) => ({
    ...seed,
    condition: seed.condition ?? "New",
    published: true,
    moderation: "Approved",
  })),
];

export const sellers = [
  {
    name: "Njie Auto Parts",
    location: "Serrekunda, The Gambia",
    initials: "NA",
    verified: true,
    rating: "4.9",
    listings: 128,
  },
  {
    name: "Banjul Auto Spares",
    location: "Banjul, The Gambia",
    initials: "BA",
    verified: true,
    rating: "4.8",
    listings: 86,
  },
  {
    name: "Sowe Motors",
    location: "Brikama, The Gambia",
    initials: "SM",
    verified: true,
    rating: "4.9",
    listings: 94,
  },
];

export type Vehicle = {
  vin?: string;
  detailsSource?: string;
  id?: string;
  ownerId?: string;
  make: string;
  model: string;
  year: number;
  engine: string;
};

export type GeoPoint = {
  lat: number;
  lng: number;
  accuracy?: number;
};

export type Order = {
  id: string;
  customerId?: string;
  dealerId?: string;
  offerId?: string;
  requestId?: string;
  subtotal?: number;
  deliveryFee?: number;
  date?: string;
  items: { product: Product; qty: number }[];
  total: number;
  status: string;
  fulfilment: string;
  name: string;
  address: string;
  phone: string;
  dropoffCoords?: GeoPoint;
};

export type Offer = {
  id: string;
  dealerId?: string;
  requestId?: string;
  date?: string;
  availability?: string;
  location?: string;
  dealer: string;
  price: number;
  condition: string;
  quantity: number;
  notes: string;
};

export type Request = {
  id: string;
  ownerId?: string;
  selectedOfferId?: string;
  orderId?: string;
  date?: string;
  part: string;
  vehicle: string;
  quantity: number;
  condition: string;
  description: string;
  status: string;
  offers: Offer[];
};

export type Dealer = {
  id: string;
  isSample?: boolean;
  name: string;
  location: string;
  initials: string;
  logo?: string;
  verified: boolean;
  rating: string;
  listings: number;
  contact: string;
  description: string;
  status: string;
};

export type DeliveryAssignment = {
  id: string;
  orderId: string;
  personnelId: string;
  status: string;
};

export type ActivityEvent = { id: string; text: string; date: string };

export type PrototypeAccount = {
  id: string;
  name: string;
  phone: string;
  role: "Customer" | "Mechanic" | "Dealer";
  salt: string;
  passwordHash: string;
  dealerId?: string;
};

export type MechanicBooking = {
  id: string;
  customerId: string;
  customerName: string;
  service: string;
  vehicle: Vehicle;
  registration: string;
  description: string;
  voiceTranscript?: string;
  image?: string;
  urgency: string;
  instructions: string;
  location: string;
  area: string;
  landmark: string;
  phone: string;
  directions: string;
  coords?: GeoPoint;
  timing: string;
  date: string;
  time: string;
  status: string;
  mechanicId?: string;
  declinedBy: string[];
  history: { status: string; date: string }[];
};

export const initialDealers: Dealer[] = [
  ...sellers,
  ...["Briggs Spare Parts", "Azimex Spare Parts", "Ibrahima Spare Parts"].map((name, i) => ({
    name,
    location: ["Brikama", "Serrekunda", "Banjul"][i] + ", The Gambia",
    initials: name
      .split(" ")
      .slice(0, 2)
      .map((w) => w[0])
      .join(""),
    verified: true,
    rating: "",
    listings: 0,
  })),
].map((s, i) => ({
  ...s,
  id: `dealer-${i + 1}`,
  isSample: true,
  contact: "+220 000 0000 (sample)",
  description: "Quality automotive spare parts and local expertise for every journey.",
  status: "Approved",
}));

export type CommunityChannel = "general" | "diagnostics" | "parts-sourcing" | "euro-vehicles";

export type CommunityMessage = {
  id: string;
  channel: CommunityChannel;
  authorId: string;
  authorName: string;
  authorRole: "Mechanic" | "Dealer";
  authorBusiness?: string | undefined;
  text: string;
  createdAt: string;
  replyToId?: string | undefined;
  vehicleTag?: string | undefined;
  partTag?: string | undefined;
  likes: string[];
  pinned?: boolean | undefined;
};

export const communityChannels: {
  id: CommunityChannel;
  name: string;
  subtitle: string;
}[] = [
  {
    id: "general",
    name: "General Workshop",
    subtitle: "Ideas, daily repairs & community updates",
  },
  {
    id: "diagnostics",
    name: "Diagnostics & Repairs",
    subtitle: "Fault codes, symptoms & troubleshooting",
  },
  {
    id: "parts-sourcing",
    name: "Parts Sourcing",
    subtitle: "Quick stock checks between mechanics & dealers",
  },
  {
    id: "euro-vehicles",
    name: "Euro & German Cars",
    subtitle: "Mercedes-Benz, BMW, Audi tips & parts",
  },
];

export const initialCommunityMessages: CommunityMessage[] = [
  {
    id: "cm-1",
    channel: "general",
    authorId: "mechanic-1",
    authorName: "Omar Ceesay",
    authorRole: "Mechanic",
    text: "Welcome to the workshop group! Feel free to share tricky repairs, ask dealers for quick stock checks, or post useful tips for everyone.",
    createdAt: "2026-12-25T09:15:00Z",
    likes: ["user-dealer-1", "mechanic-2", "user-dealer-2"],
    pinned: true,
  },
  {
    id: "cm-2",
    channel: "general",
    authorId: "user-dealer-1",
    authorName: "Fatou Sowe",
    authorRole: "Dealer",
    authorBusiness: "Njie Auto Parts",
    text: "Great idea Omar. Fresh shipment of Hilux and Corolla suspension kits just landed in Serrekunda — happy to help any workshop needing measurements or OEM cross-checks.",
    createdAt: "2026-12-25T10:02:00Z",
    likes: ["mechanic-1", "mechanic-2"],
  },
  {
    id: "cm-3",
    channel: "general",
    authorId: "mechanic-2",
    authorName: "Ebrima Jatta",
    authorRole: "Mechanic",
    text: "Finished a full timing chain job on a 2018 Prado this morning. Quick reminder: always check the tensioner oil feed screen while the cover is off — saved this owner a repeat failure.",
    createdAt: "2026-12-26T08:40:00Z",
    vehicleTag: "Toyota Land Cruiser Prado 2018",
    likes: ["mechanic-1", "user-dealer-2"],
  },
  {
    id: "cm-4",
    channel: "general",
    authorId: "user-dealer-2",
    authorName: "Musa Njie",
    authorRole: "Dealer",
    authorBusiness: "Banjul Auto Spares",
    text: "Appreciate tips like that Ebrima. Knowing what fails alongside the main kit helps us advise mechanics to bundle the small gaskets before dispatch.",
    createdAt: "2026-12-26T09:12:00Z",
    replyToId: "cm-3",
    likes: ["mechanic-2"],
  },
  {
    id: "cm-5",
    channel: "diagnostics",
    authorId: "mechanic-2",
    authorName: "Ebrima Jatta",
    authorRole: "Mechanic",
    text: "Quick one: getting intermittent P0299 underboost on a 2019 Hilux 2.8D under load. Turbo actuator moves freely by hand. Anyone seen a hairline split on the intercooler lower hose causing this?",
    createdAt: "2026-12-25T14:20:00Z",
    vehicleTag: "Toyota Hilux 2019 · 2.8L Diesel",
    likes: ["mechanic-1"],
  },
  {
    id: "cm-6",
    channel: "diagnostics",
    authorId: "mechanic-1",
    authorName: "Omar Ceesay",
    authorRole: "Mechanic",
    text: "Yes, seen it twice last month. Smoke test the cold-side hose right by the clamp — it only opens up above 1.2 bar so a visual check misses it.",
    createdAt: "2026-12-25T14:48:00Z",
    replyToId: "cm-5",
    likes: ["mechanic-2", "user-dealer-1"],
  },
  {
    id: "cm-7",
    channel: "diagnostics",
    authorId: "user-dealer-3",
    authorName: "Awa Sowe",
    authorRole: "Dealer",
    authorBusiness: "Sowe Motors",
    text: "If it turns out to be the boost pressure sensor instead of the hose, we keep genuine Denso units in stock for the 1GD-FTV engine.",
    createdAt: "2026-12-26T11:05:00Z",
    partTag: "Denso MAP Sensor · 1GD-FTV",
    likes: ["mechanic-2"],
  },
  {
    id: "cm-8",
    channel: "parts-sourcing",
    authorId: "mechanic-1",
    authorName: "Omar Ceesay",
    authorRole: "Mechanic",
    text: "Does anyone have front Brembo or OEM-spec brake discs & pads ready for same-day pickup for a 2020 Hilux 2.8D?",
    createdAt: "2026-12-26T10:15:00Z",
    vehicleTag: "Toyota Hilux 2020",
    partTag: "OEM 43512-0K060",
    likes: [],
  },
  {
    id: "cm-9",
    channel: "parts-sourcing",
    authorId: "user-dealer-2",
    authorName: "Musa Njie",
    authorRole: "Dealer",
    authorBusiness: "Banjul Auto Spares",
    text: "We have 24 sets in stock at GMD 4,250. You can grab it through the marketplace listing or send a quick request and I will lock one aside for your rider.",
    createdAt: "2026-12-26T10:22:00Z",
    replyToId: "cm-8",
    partTag: "BR-09241",
    likes: ["mechanic-1"],
  },
  {
    id: "cm-10",
    channel: "euro-vehicles",
    authorId: "user-dealer-1",
    authorName: "Fatou Sowe",
    authorRole: "Dealer",
    authorBusiness: "Njie Auto Parts",
    text: "Heads up for anyone working on W205 C-Class suspension — we now stock KYB Excel-G shocks and front control arms with matching vin-checkable part numbers.",
    createdAt: "2026-12-25T16:30:00Z",
    vehicleTag: "Mercedes-Benz C-Class 2015–2021",
    partTag: "KY-34902",
    likes: ["mechanic-1", "mechanic-2"],
    pinned: true,
  },
  {
    id: "cm-11",
    channel: "euro-vehicles",
    authorId: "mechanic-1",
    authorName: "Omar Ceesay",
    authorRole: "Mechanic",
    text: "Good to know! Also sharing a quick BMW F30 tip: before replacing the electric water pump for overheating, double-check the thermostat connector pins for coolant wicking.",
    createdAt: "2026-12-26T13:10:00Z",
    vehicleTag: "BMW 3 Series (F30)",
    likes: ["user-dealer-1"],
  },
];

export type DemoState = {
  onboardingComplete: boolean;
  accounts: PrototypeAccount[];
  accountIds: Record<string, string>;
  bookings: MechanicBooking[];
  mechanicAvailability: Record<string, boolean>;
  communityMessages?: CommunityMessage[] | undefined;
  products: Product[];
  cart: Record<string, number>;
  saved?: string[];
  shoppingByUser?: Record<
    string,
    { cart: Record<string, number>; saved: string[]; vehicle: Vehicle | null }
  >;
  profilesByUser?: Record<string, { name: string; phone: string; email: string }>;
  vehicle: Vehicle | null;
  vehicles: Vehicle[];
  orders: Order[];
  requests: Request[];
  deliveryStatus: string;
  dealers: Dealer[];
  activeDealerId: string;
  deliveries: DeliveryAssignment[];
  activity: ActivityEvent[];
  platform: { marketplace: string; support: string; announcement: string };
  users: { id?: string; dealerId?: string; name: string; role: string; status: string }[];
  applications: { id?: string; name: string; location: string; status: string }[];
  notifications: { id: string; userId?: string; target?: string; text: string; read: boolean }[];
  profile: { name: string; email: string; phone: string };
  role: string;
};

export const deliverySteps = [
  "Assigned",
  "Accepted",
  "Heading to seller",
  "Item collected",
  "In transit",
  "Delivered",
  "Delivery completed",
];

export const initialState: DemoState = {
  onboardingComplete: false,
  accounts: [],
  accountIds: {},
  bookings: [],
  mechanicAvailability: { "mechanic-1": true, "mechanic-2": true },
  communityMessages: initialCommunityMessages,
  dealers: initialDealers,
  activeDealerId: "dealer-1",
  deliveries: [
    { id: "DL-2048", orderId: "DP-2048", personnelId: "delivery-1", status: "Assigned" },
  ],
  activity: [],
  platform: { marketplace: "DEPANEH", support: "help@example.com", announcement: "" },
  products: [
    ...initialProducts,
    {
      ...initialProducts[0]!,
      id: "individual-alternator",
      name: "Toyota Corolla Alternator",
      part: "27060-0D110",
      category: "Electrical",
      price: 3200,
      stock: 1,
      condition: "Used",
      make: "Toyota",
      model: "Corolla",
      from: 2010,
      to: 2016,
      engine: "1.8L Petrol",
      seller: "Musa Ceesay",
      sellerId: "mechanic-2",
      dealerId: "mechanic-2",
      sellerType: "Individual Mechanic",
      region: "West Coast",
      area: "Brikama",
      location: "Brikama, West Coast",
      landmark: "Near the central market",
      description:
        "Working alternator removed from a Toyota Corolla. Tested and ready for installation. Sample listing.",
      image: partImages.alternator,
      images: [partImages.alternator],
      moderation: "Approved",
      published: true,
      negotiable: true,
    },
    {
      ...initialProducts[0]!,
      id: "pending-filter",
      name: "Toyota Oil Filter",
      part: "OF-90915",
      price: 650,
      image: partImages.filter,
      published: false,
      moderation: "Pending",
    },
    {
      ...initialProducts[2]!,
      id: "rejected-alternator",
      name: "Used Alternator — under review",
      image: partImages.alternator,
      published: false,
      moderation: "Rejected",
    },
  ],
  cart: {},
  vehicle: null,
  vehicles: [],
  orders: [
    {
      id: "DP-2048",
      items: [{ product: initialProducts[1]!, qty: 1 }],
      total: 4500,
      status: "Confirmed",
      fulfilment: "Delivery",
      name: "Lamin Jallow",
      address: "Kairaba Avenue, Serrekunda",
      phone: "+220 000 0000 (sample)",
    },
  ],
  requests: [
    {
      id: "RQ-1042",
      part: "Front brake pads",
      vehicle: "Toyota Hilux 2020 · 2.8L Diesel",
      quantity: 2,
      condition: "New",
      description: "Front axle pads for a customer repair. Prefer OEM quality.",
      status: "Offers received",
      offers: [
        {
          id: "OF-1",
          dealer: "Njie Auto Parts",
          price: 4200,
          condition: "New",
          quantity: 4,
          notes: "In stock. Collection in Serrekunda today.",
        },
        {
          id: "OF-2",
          dealer: "Banjul Auto Spares",
          price: 3950,
          condition: "New",
          quantity: 6,
          notes: "OEM-equivalent. Delivery available.",
        },
      ],
    },
  ],
  deliveryStatus: "Assigned",
  users: [
    { id: "customer-1", name: "Lamin Jallow", role: "Customer", status: "Active" },
    { id: "mechanic-1", name: "Omar Ceesay", role: "Mechanic", status: "Active" },
    {
      id: "user-dealer-1",
      dealerId: "dealer-1",
      name: "Fatou Sowe",
      role: "Dealer",
      status: "Active",
    },
    {
      id: "user-dealer-2",
      dealerId: "dealer-2",
      name: "Musa Njie",
      role: "Dealer",
      status: "Active",
    },
    {
      id: "user-dealer-3",
      dealerId: "dealer-3",
      name: "Awa Sowe",
      role: "Dealer",
      status: "Active",
    },
    { id: "delivery-1", name: "Abdou Touray", role: "Delivery", status: "Active" },
    { id: "admin-1", name: "DEPANEH Administrator", role: "Admin", status: "Active" },
    { id: "customer-2", name: "Isatou Bah", role: "Customer", status: "Active" },
    { id: "mechanic-2", name: "Ebrima Jatta", role: "Mechanic", status: "Active" },
    { id: "delivery-2", name: "Alieu Sarr", role: "Delivery", status: "Active" },
  ],
  applications: [
    { name: "Touray Auto Centre", location: "Bakau", status: "Pending" },
    { name: "Jatta Motor Spares", location: "Brikama", status: "Pending" },
  ],
  notifications: [
    {
      id: "N1",
      text: "Welcome to DEPANEH. Find the right part for your next journey.",
      read: false,
    },
    { id: "N2", text: "Your order DP-2048 has been confirmed.", read: false },
  ],
  profile: { name: "Lamin Jallow", email: "lamin@example.com", phone: "+220 000 0000" },
  role: "Customer",
};

export function money(n: number) {
  return `GMD ${n.toLocaleString("en-US")}`;
}

export function compatible(p: Product, v: Vehicle) {
  return (
    p.compatibility?.some(
      (c) =>
        c.make.toLowerCase() === v.make.toLowerCase() &&
        c.model.toLowerCase() === v.model.toLowerCase() &&
        c.year === v.year &&
        (!c.engine || c.engine === v.engine),
    ) ||
    (p.make === v.make &&
      p.model === v.model &&
      v.year >= p.from &&
      v.year <= p.to &&
      p.engine === v.engine)
  );
}

export function cartTotal(products: Product[], cart: Record<string, number>) {
  return products.reduce((sum, p) => sum + p.price * (cart[p.id] ?? 0), 0);
}

export function nextDelivery(status: string) {
  const i = deliverySteps.indexOf(status);
  return deliverySteps[Math.min(i + 1, deliverySteps.length - 1)] ?? deliverySteps[0]!;
}
