import type {
  AnalyzeResponse,
  DiagnosticFlag,
  FactoryChallenge,
  FactoryChallengeInput,
  MatchResult,
  PrototypeIntakeInput,
  RECPDiagnostic,
  ResearchPrototype,
  SectorBenchmark,
  SectorName,
} from "@/types/offtake";
import {
  getSectorSchematicSvg,
  PROTOTYPE_SCHEMATICS,
} from "@/lib/prototypeVisuals";

export const SECTOR_LIST: SectorName[] = [
  "Plastics & Packaging",
  "Food & Agro-Processing",
  "Metal & Fabrication",
  "Chemicals & Paints",
  "Plastics, Rubber & Foam",
  "Pulp, Paper, Printing & Publishing",
  "Electrical & Electronics",
  "Non-Metallic Mineral Products",
  "Motor Vehicle & Miscellaneous Assembly",
];

export const SECTOR_BENCHMARKS: Record<SectorName, SectorBenchmark> = {
  "Plastics & Packaging": {
    sector: "Plastics & Packaging",
    benchmark_energy_cost_per_ton_ngn: 92_000.0,
    benchmark_scrap_rate_pct: 3.2,
    primary_unit_operations: "Extrusion, blow moulding, thermal barrel heating, die tooling",
  },
  "Food & Agro-Processing": {
    sector: "Food & Agro-Processing",
    benchmark_energy_cost_per_ton_ngn: 68_000.0,
    benchmark_scrap_rate_pct: 4.0,
    primary_unit_operations: "Flash drying, moisture control, milling, aseptic packaging",
  },
  "Metal & Fabrication": {
    sector: "Metal & Fabrication",
    benchmark_energy_cost_per_ton_ngn: 115_000.0,
    benchmark_scrap_rate_pct: 2.8,
    primary_unit_operations: "Pneumatic stamping, compressed air lines, CNC/alloy tooling",
  },
  "Chemicals & Paints": {
    sector: "Chemicals & Paints",
    benchmark_energy_cost_per_ton_ngn: 79_000.0,
    benchmark_scrap_rate_pct: 2.5,
    primary_unit_operations: "High-shear mixing, rheology/viscosity control, batch sealing",
  },
  "Plastics, Rubber & Foam": {
    sector: "Plastics, Rubber & Foam",
    benchmark_energy_cost_per_ton_ngn: 96_000.0,
    benchmark_scrap_rate_pct: 3.5,
    primary_unit_operations: "Vulcanisation, foaming, calendaring, thermal curing",
  },
  "Pulp, Paper, Printing & Publishing": {
    sector: "Pulp, Paper, Printing & Publishing",
    benchmark_energy_cost_per_ton_ngn: 84_000.0,
    benchmark_scrap_rate_pct: 3.8,
    primary_unit_operations: "Pulping, steam drying cylinders, offset press, trim waste recovery",
  },
  "Electrical & Electronics": {
    sector: "Electrical & Electronics",
    benchmark_energy_cost_per_ton_ngn: 74_000.0,
    benchmark_scrap_rate_pct: 2.2,
    primary_unit_operations: "Cable extrusion, coil winding, reflow soldering, QA testing",
  },
  "Non-Metallic Mineral Products": {
    sector: "Non-Metallic Mineral Products",
    benchmark_energy_cost_per_ton_ngn: 128_000.0,
    benchmark_scrap_rate_pct: 3.4,
    primary_unit_operations: "Kiln firing, clinker grinding, ceramic/glass thermal annealing",
  },
  "Motor Vehicle & Miscellaneous Assembly": {
    sector: "Motor Vehicle & Miscellaneous Assembly",
    benchmark_energy_cost_per_ton_ngn: 105_000.0,
    benchmark_scrap_rate_pct: 2.6,
    primary_unit_operations: "Pneumatic assembly, paint booth curing, welding, torque QA",
  },
};

export const PRESET_FACTORIES: FactoryChallenge[] = [
  {
    id: "sim-factory-ikorodu-polymer",
    company_name: "Ikorodu Polymer & Extrusion Works Ltd",
    sector: "Plastics & Packaging",
    location: "Ikorodu Industrial Estate, Lagos",
    monthly_diesel_ngn: 14_800_000.0,
    monthly_grid_ngn: 4_200_000.0,
    monthly_output_tons: 145.0,
    unit_value_ngn: 1_350_000.0,
    scrap_rate_pct: 8.4,
    problem_narrative:
      "Severe thermal drift on twin-screw extruder barrels during diesel generator switchovers causes uneven melt viscosity, die-head nozzle clogging, and high start-up polymer scrap.",
    extracted_tags: ["thermal", "extruder", "diesel", "nozzle", "viscosity"],
    tag_extraction_source: "DETERMINISTIC_FALLBACK",
    data_source: "SIMULATED_BENCHMARK",
  },
  {
    id: "sim-factory-ikeja-agro",
    company_name: "Oba Akran Agro-Milling & Foods Plc",
    sector: "Food & Agro-Processing",
    location: "Ikeja Industrial Zone, Lagos",
    monthly_diesel_ngn: 11_400_000.0,
    monthly_grid_ngn: 3_600_000.0,
    monthly_output_tons: 170.0,
    unit_value_ngn: 980_000.0,
    scrap_rate_pct: 9.2,
    problem_narrative:
      "High moisture variance in cassava and maize flash dryer chambers drives excessive diesel burner consumption and batch caking during humid wet-season runs.",
    extracted_tags: ["dryer", "moisture", "diesel", "thermal", "milling"],
    tag_extraction_source: "DETERMINISTIC_FALLBACK",
    data_source: "SIMULATED_BENCHMARK",
  },
  {
    id: "sim-factory-agbara-metal",
    company_name: "Agbara Precision Stamping & Alloys Ltd",
    sector: "Metal & Fabrication",
    location: "Agbara / Lagos-Badagry Corridor",
    monthly_diesel_ngn: 18_200_000.0,
    monthly_grid_ngn: 5_100_000.0,
    monthly_output_tons: 155.0,
    unit_value_ngn: 2_100_000.0,
    scrap_rate_pct: 6.9,
    problem_narrative:
      "Unmonitored compressed air line leaks and pneumatic stamping pressure drops force compressors to run continuously on diesel, causing premature CNC die wear and burrs.",
    extracted_tags: ["compressor", "leak", "stamping", "diesel", "cnc"],
    tag_extraction_source: "DETERMINISTIC_FALLBACK",
    data_source: "SIMULATED_BENCHMARK",
  },
  {
    id: "sim-factory-ikeja-paints",
    company_name: "Ikeja Coatings & Industrial Chemicals Ltd",
    sector: "Chemicals & Paints",
    location: "Oregun / Ikeja, Lagos",
    monthly_diesel_ngn: 9_600_000.0,
    monthly_grid_ngn: 3_900_000.0,
    monthly_output_tons: 125.0,
    unit_value_ngn: 1_650_000.0,
    scrap_rate_pct: 6.5,
    problem_narrative:
      "Inconsistent high-shear mixing viscosity and poor batch sealing lead to off-spec emulsion batches, solvent evaporation losses, and counterfeit packaging complaints.",
    extracted_tags: ["viscosity", "mixing", "leak", "counterfeit", "diesel"],
    tag_extraction_source: "DETERMINISTIC_FALLBACK",
    data_source: "SIMULATED_BENCHMARK",
  },
];

export const PRESET_PROTOTYPES: ResearchPrototype[] = [
  {
    id: "sim-proto-thermal-extruder",
    title: "PID Closed-Loop Extruder Thermal & Nozzle Stabiliser",
    department: "Mechanical & Mechatronics Engineering, LASUSTECH",
    lead_researcher: "Engr. Dr. Tunde Adeyemi",
    trl_level: 6,
    ethics_cleared: true,
    is_commercial_ready: true,
    sectors: ["Plastics & Packaging"],
    capability_tags: ["thermal", "extruder", "nozzle", "viscosity", "diesel"],
    summary:
      "Retrofittable solid-state PID barrel zone controller with die-head thermocouple feedback that eliminates thermal overshoot during diesel-grid switchovers.",
    energy_gain_ratio: 0.42,
    scrap_reduction_ratio: 0.55,
    pilot_cost_ngn: 3_200_000.0,
    data_source: "SIMULATED_BENCHMARK",
    image_url: PROTOTYPE_SCHEMATICS["sim-proto-thermal-extruder"],
  },
  {
    id: "sim-proto-biomass-dryer",
    title: "Hybrid Solar-Thermal Flash Dryer Moisture Controller",
    department: "Agricultural & Bio-Systems Engineering, LASUSTECH",
    lead_researcher: "Prof. Funke Ogunleye",
    trl_level: 5,
    ethics_cleared: true,
    is_commercial_ready: true,
    sectors: ["Food & Agro-Processing"],
    capability_tags: ["dryer", "moisture", "thermal", "milling", "diesel"],
    summary:
      "Automated inline capacitive moisture sensor and heat-recovery plenum that cuts diesel burner duty cycle by 38% and prevents batch caking.",
    energy_gain_ratio: 0.46,
    scrap_reduction_ratio: 0.48,
    pilot_cost_ngn: 2_850_000.0,
    data_source: "SIMULATED_BENCHMARK",
    image_url: PROTOTYPE_SCHEMATICS["sim-proto-biomass-dryer"],
  },
  {
    id: "sim-proto-ultrasonic-air",
    title: "Ultrasonic Compressed-Air Leak & VFD Load Balancer",
    department: "Electrical & Electronics Engineering, LASUSTECH",
    lead_researcher: "Dr. Chinedu Okafor",
    trl_level: 5,
    ethics_cleared: true,
    is_commercial_ready: true,
    sectors: ["Metal & Fabrication", "Plastics & Packaging"],
    capability_tags: ["compressor", "leak", "stamping", "diesel", "cnc"],
    summary:
      "Edge acoustic leak-locator and variable-frequency compressor trim module that stabilises pneumatic line pressure and cuts idle diesel draw.",
    energy_gain_ratio: 0.4,
    scrap_reduction_ratio: 0.35,
    pilot_cost_ngn: 3_500_000.0,
    data_source: "SIMULATED_BENCHMARK",
    image_url: PROTOTYPE_SCHEMATICS["sim-proto-ultrasonic-air"],
  },
  {
    id: "sim-proto-rheology-mixer",
    title: "Inline Ultrasonic Viscometer & High-Shear Batch Controller",
    department: "Chemical & Polymer Engineering, LASUSTECH",
    lead_researcher: "Dr. Amina Bello",
    trl_level: 4,
    ethics_cleared: true,
    is_commercial_ready: true,
    sectors: ["Chemicals & Paints", "Plastics & Packaging"],
    capability_tags: ["viscosity", "mixing", "leak", "counterfeit"],
    summary:
      "Non-invasive inline rheology probe and automated impeller speed governor for zero-waste emulsion batching and tamper-evident seal verification.",
    energy_gain_ratio: 0.28,
    scrap_reduction_ratio: 0.52,
    pilot_cost_ngn: 2_600_000.0,
    data_source: "SIMULATED_BENCHMARK",
    image_url: PROTOTYPE_SCHEMATICS["sim-proto-rheology-mixer"],
  },
  {
    id: "sim-proto-diesel-synchro",
    title: "Smart Gen-Grid Load Shedding & Power Factor Governor",
    department: "Electrical & Electronics Engineering, LASUSTECH",
    lead_researcher: "Engr. Segun Balogun",
    trl_level: 6,
    ethics_cleared: true,
    is_commercial_ready: true,
    sectors: [
      "Plastics & Packaging",
      "Food & Agro-Processing",
      "Metal & Fabrication",
      "Chemicals & Paints",
    ],
    capability_tags: ["diesel", "compressor", "thermal", "extruder", "dryer"],
    summary:
      "Cross-sector reactive power compensator and inductive motor soft-starter that reduces captive diesel kVA peaks across heavy plant machinery.",
    energy_gain_ratio: 0.32,
    scrap_reduction_ratio: 0.15,
    pilot_cost_ngn: 2_400_000.0,
    data_source: "SIMULATED_BENCHMARK",
    image_url: PROTOTYPE_SCHEMATICS["sim-proto-diesel-synchro"],
  },
  {
    id: "sim-proto-unready-concept",
    title: "Graphene-Coated Waste Heat Thermoelectric Harvester",
    department: "Materials & Metallurgical Engineering, LASUSTECH",
    lead_researcher: "M.Sc. Research Cohort",
    trl_level: 2,
    ethics_cleared: false,
    is_commercial_ready: false,
    sectors: ["Plastics & Packaging", "Metal & Fabrication"],
    capability_tags: ["thermal", "diesel", "extruder"],
    summary:
      "Early benchtop thermoelectric tile concept; pending LASUSTECH Research Ethics Committee clearance and industrial safety validation.",
    energy_gain_ratio: 0.2,
    scrap_reduction_ratio: 0.1,
    pilot_cost_ngn: 4_800_000.0,
    data_source: "SIMULATED_BENCHMARK",
    image_url: PROTOTYPE_SCHEMATICS["sim-proto-unready-concept"],
  },
];

const KEYWORD_TAG_MAP: Record<string, readonly string[]> = {
  thermal: ["thermal", "heat", "temperature", "barrel", "burner", "oven", "kiln", "pid"],
  extruder: ["extruder", "extrusion", "screw", "blow mould", "moulding", "die"],
  diesel: ["diesel", "generator", "gen-set", "genset", "fuel", "kva", "power"],
  nozzle: ["nozzle", "clog", "orifice", "die-head", "injector"],
  dryer: ["dryer", "drying", "flash dry", "dehydrat"],
  moisture: ["moisture", "humid", "wet", "damp", "caking", "water"],
  compressor: ["compressor", "pneumatic", "compressed air", "bar", "psi", "vfd"],
  leak: ["leak", "sealing", "seal", "evaporation", "pressure drop", "valve"],
  viscosity: ["viscosity", "rheology", "melt", "emulsion", "thick", "slurry"],
  counterfeit: ["counterfeit", "tamper", "authenticity", "batch code", "adulterat"],
  milling: ["mill", "milling", "grinding", "cassava", "maize", "grain"],
  stamping: ["stamping", "press", "punch", "burr", "sheet metal"],
  cnc: ["cnc", "machining", "tooling", "alloy", "lathe"],
  mixing: ["mix", "mixing", "impeller", "high-shear", "agitator", "blend"],
};

function escapeRegExp(str: string): string {
  return str.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

export function extractTagsDeterministic(text: string): string[] {
  const normalized = text.toLowerCase();
  const matched: string[] = [];
  for (const [tag, keywords] of Object.entries(KEYWORD_TAG_MAP)) {
    const hasMatch = keywords.some((kw) => {
      const regex = new RegExp(`\\b${escapeRegExp(kw)}`);
      return regex.test(normalized);
    });
    if (hasMatch) {
      matched.push(tag);
    }
  }
  return matched.length > 0 ? matched : ["thermal", "diesel"];
}

function roundTo(val: number, decimals: number): number {
  const factor = 10 ** decimals;
  return Math.round(val * factor) / factor;
}

function formatIntegerNaira(amount: number): string {
  return Math.round(amount).toLocaleString("en-US");
}

const DIESEL_DEPENDENCY_THRESHOLD_PCT = 66.0;
const BASELINE_EFFICIENCY_HEADROOM_RATIO = 0.08;
const MIN_SCRAP_VARIANCE_PCT = 0.5;

export function runLocalDiagnostic(
  payload: FactoryChallengeInput,
  benchmarks: Record<SectorName, SectorBenchmark> = SECTOR_BENCHMARKS
): RECPDiagnostic {
  const benchmark = benchmarks[payload.sector] ?? SECTOR_BENCHMARKS["Plastics & Packaging"];
  const safeDiesel = Number.isFinite(payload.monthly_diesel_ngn)
    ? Math.max(0, payload.monthly_diesel_ngn)
    : 0;
  const safeGrid = Number.isFinite(payload.monthly_grid_ngn)
    ? Math.max(0, payload.monthly_grid_ngn)
    : 0;
  const safeTons =
    Number.isFinite(payload.monthly_output_tons) && payload.monthly_output_tons > 0
      ? payload.monthly_output_tons
      : 1;
  const safeUnitValue = Number.isFinite(payload.unit_value_ngn)
    ? Math.max(0, payload.unit_value_ngn)
    : 0;
  const safeScrapPct = Number.isFinite(payload.scrap_rate_pct)
    ? Math.min(100, Math.max(0, payload.scrap_rate_pct))
    : 0;
  const monthlyEnergy = safeDiesel + safeGrid;

  const annualEnergySpend = monthlyEnergy * 12.0;
  const plantEnergyPerTon = monthlyEnergy / safeTons;
  const dieselSharePct =
    monthlyEnergy > 0 ? (safeDiesel / monthlyEnergy) * 100.0 : 0.0;

  let excessEnergyLoss: number;
  if (
    plantEnergyPerTon > benchmark.benchmark_energy_cost_per_ton_ngn &&
    plantEnergyPerTon > 0
  ) {
    const excessRatio =
      (plantEnergyPerTon - benchmark.benchmark_energy_cost_per_ton_ngn) / plantEnergyPerTon;
    excessEnergyLoss = annualEnergySpend * excessRatio;
  } else {
    excessEnergyLoss = annualEnergySpend * BASELINE_EFFICIENCY_HEADROOM_RATIO;
  }

  const annualOutputValue = safeTons * 12.0 * safeUnitValue;
  const excessScrapPct = Math.max(
    MIN_SCRAP_VARIANCE_PCT,
    safeScrapPct - benchmark.benchmark_scrap_rate_pct
  );
  const annualScrapLoss = annualOutputValue * (excessScrapPct / 100.0);
  const totalRecoverableLoss = excessEnergyLoss + annualScrapLoss;

  const flags: DiagnosticFlag[] = [];
  if (dieselSharePct > DIESEL_DEPENDENCY_THRESHOLD_PCT) {
    flags.push({
      code: "HIGH_DIESEL_DEPENDENCY",
      severity: "CRITICAL",
      message: `Captive diesel accounts for ${dieselSharePct.toFixed(1)}% of energy spend (> ${DIESEL_DEPENDENCY_THRESHOLD_PCT.toFixed(0)}% ISO 50001 risk threshold).`,
    });
  }
  if (plantEnergyPerTon > benchmark.benchmark_energy_cost_per_ton_ngn) {
    flags.push({
      code: "EXCESS_ENERGY_INTENSITY",
      severity: "WARNING",
      message: `Specific energy cost (₦${formatIntegerNaira(plantEnergyPerTon)}/ton) exceeds ${benchmark.sector} benchmark (₦${formatIntegerNaira(benchmark.benchmark_energy_cost_per_ton_ngn)}/ton).`,
    });
  }
  if (safeScrapPct > benchmark.benchmark_scrap_rate_pct) {
    flags.push({
      code: "EXCESS_SCRAP_RATE",
      severity: "WARNING",
      message: `Plant scrap rate (${safeScrapPct.toFixed(1)}%) exceeds ${benchmark.sector} target (${benchmark.benchmark_scrap_rate_pct.toFixed(1)}%).`,
    });
  }

  return {
    annual_energy_spend_ngn: roundTo(annualEnergySpend, 2),
    plant_energy_cost_per_ton_ngn: roundTo(plantEnergyPerTon, 2),
    benchmark_energy_cost_per_ton_ngn: benchmark.benchmark_energy_cost_per_ton_ngn,
    benchmark_scrap_rate_pct: benchmark.benchmark_scrap_rate_pct,
    diesel_share_pct: roundTo(dieselSharePct, 1),
    excess_energy_loss_ngn: roundTo(excessEnergyLoss, 2),
    annual_scrap_loss_ngn: roundTo(annualScrapLoss, 2),
    total_recoverable_loss_ngn: roundTo(totalRecoverableLoss, 2),
    flags,
    engine_mode: "LOCAL_OFFLINE",
  };
}

const MAX_TAG_SCORE = 50.0;
const DIRECT_SECTOR_SCORE = 30.0;
const CROSS_SECTOR_SCORE = 10.0;
const MAX_FIT_SCORE = 98.0;

export function rankLocalMatches(
  challenge: FactoryChallenge,
  diagnostic: RECPDiagnostic,
  prototypes: ResearchPrototype[],
  limit = 3
): MatchResult[] {
  const eligible = prototypes.filter((p) => p.ethics_cleared && p.trl_level >= 4);
  const challengeTags = new Set(challenge.extracted_tags);

  const results: MatchResult[] = eligible.map((prototype) => {
    const protoTags = new Set(prototype.capability_tags);
    const matchedTags = Array.from(challengeTags)
      .filter((t) => protoTags.has(t))
      .sort();

    const tagScore =
      challengeTags.size > 0
        ? Math.min(MAX_TAG_SCORE, (matchedTags.length / challengeTags.size) * MAX_TAG_SCORE)
        : 0.0;

    const sectorAligned = prototype.sectors.includes(challenge.sector);
    const sectorScore = sectorAligned ? DIRECT_SECTOR_SCORE : CROSS_SECTOR_SCORE;

    const projectedAnnualSavings =
      diagnostic.excess_energy_loss_ngn * prototype.energy_gain_ratio +
      diagnostic.annual_scrap_loss_ngn * prototype.scrap_reduction_ratio;

    const monthlySavings = projectedAnnualSavings / 12.0;
    const paybackMonths =
      monthlySavings > 0 ? prototype.pilot_cost_ngn / monthlySavings : 99.0;

    const paybackScore = Math.max(4.0, Math.min(20.0, 20.0 - 1.1 * paybackMonths));
    const fitScore = Math.min(MAX_FIT_SCORE, tagScore + sectorScore + paybackScore);

    const drivers =
      matchedTags.length > 0 ? matchedTags.join(", ") : "general plant efficiency";
    const sectorNote = sectorAligned ? "direct sector fit" : "cross-sector applicability";
    const rationale = `TRL ${prototype.trl_level} (Ethics Cleared) with ${sectorNote}; targets ${drivers} for ${(prototype.energy_gain_ratio * 100).toFixed(0)}% energy leak capture and ${(prototype.scrap_reduction_ratio * 100).toFixed(0)}% scrap reduction (${paybackMonths.toFixed(1)}-month payback).`;

    return {
      prototype,
      fit_score: roundTo(fitScore, 1),
      tag_score: roundTo(tagScore, 1),
      sector_score: roundTo(sectorScore, 1),
      payback_score: roundTo(paybackScore, 1),
      matched_tags: matchedTags,
      projected_annual_savings_ngn: roundTo(projectedAnnualSavings, 2),
      payback_months: roundTo(paybackMonths, 2),
      match_rationale: rationale,
    };
  });

  results.sort((a, b) => {
    if (b.fit_score !== a.fit_score) return b.fit_score - a.fit_score;
    return a.payback_months - b.payback_months;
  });

  return results.slice(0, limit);
}

export function runLocalAnalyze(
  payload: FactoryChallengeInput,
  prototypes: ResearchPrototype[],
  benchmarks: Record<SectorName, SectorBenchmark> = SECTOR_BENCHMARKS
): AnalyzeResponse {
  const extractedTags = extractTagsDeterministic(payload.problem_narrative);
  const challenge: FactoryChallenge = {
    ...payload,
    id: `local-challenge-${Date.now().toString(36)}`,
    extracted_tags: extractedTags,
    tag_extraction_source: "DETERMINISTIC_FALLBACK",
  };
  const diagnostic = runLocalDiagnostic(payload, benchmarks);
  const matches = rankLocalMatches(challenge, diagnostic, prototypes);
  return {
    challenge,
    diagnostic,
    matches,
  };
}

export function createLocalPrototype(input: PrototypeIntakeInput): ResearchPrototype {
  const capabilityTags = extractTagsDeterministic(`${input.title} ${input.summary}`);
  const fallbackSector = input.sectors[0] ?? "Plastics & Packaging";
  return {
    ...input,
    id: `live-proto-${Date.now().toString(36)}`,
    capability_tags: capabilityTags,
    data_source: "LIVE_INTAKE",
    is_commercial_ready: input.ethics_cleared && input.trl_level >= 4,
    image_url: input.image_url || getSectorSchematicSvg(fallbackSector),
  };
}

export function formatNaira(amount: number): string {
  if (!Number.isFinite(amount)) return "₦0";
  const abs = Math.abs(amount);
  const sign = amount < 0 ? "-" : "";
  if (abs >= 1_000_000_000) {
    return `${sign}₦${(abs / 1_000_000_000).toFixed(2)}B`;
  }
  return `${sign}₦${Math.round(abs).toLocaleString("en-US")}`;
}

export function formatNairaCompact(amount: number): string {
  if (!Number.isFinite(amount)) return "₦0";
  const abs = Math.abs(amount);
  const sign = amount < 0 ? "-" : "";
  if (abs >= 1_000_000_000) {
    return `${sign}₦${(abs / 1_000_000_000).toFixed(2)}B`;
  }
  if (abs >= 1_000_000) {
    return `${sign}₦${(abs / 1_000_000).toFixed(2)}M`;
  }
  if (abs >= 1_000) {
    return `${sign}₦${(abs / 1_000).toFixed(0)}k`;
  }
  return `${sign}₦${Math.round(abs).toLocaleString("en-US")}`;
}
