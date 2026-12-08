export type SectorName =
  | "Plastics & Packaging"
  | "Food & Agro-Processing"
  | "Metal & Fabrication"
  | "Chemicals & Paints"
  | "Plastics, Rubber & Foam"
  | "Pulp, Paper, Printing & Publishing"
  | "Electrical & Electronics"
  | "Non-Metallic Mineral Products"
  | "Motor Vehicle & Miscellaneous Assembly";

export type DataSource = "SIMULATED_BENCHMARK" | "LIVE_INTAKE";
export type EngineMode = "FASTAPI_LIVE" | "LOCAL_OFFLINE";
export type FlagSeverity = "WARNING" | "CRITICAL";
export type TagExtractionSource = "LLM" | "DETERMINISTIC_FALLBACK";
export type FundingScheme = "LASRIC_50_50" | "SAIL_6PCT_MSME" | "SELF_FUNDED";

export interface SectorBenchmark {
  sector: SectorName;
  benchmark_energy_cost_per_ton_ngn: number;
  benchmark_scrap_rate_pct: number;
  primary_unit_operations: string;
}

export interface FactoryChallengeInput {
  company_name: string;
  sector: SectorName;
  location: string;
  monthly_diesel_ngn: number;
  monthly_grid_ngn: number;
  monthly_output_tons: number;
  unit_value_ngn: number;
  scrap_rate_pct: number;
  problem_narrative: string;
  data_source: DataSource;
}

export interface FactoryChallenge extends FactoryChallengeInput {
  id: string;
  extracted_tags: string[];
  tag_extraction_source: TagExtractionSource;
}

export interface DiagnosticFlag {
  code: "HIGH_DIESEL_DEPENDENCY" | "EXCESS_ENERGY_INTENSITY" | "EXCESS_SCRAP_RATE";
  severity: FlagSeverity;
  message: string;
}

export interface RECPDiagnostic {
  annual_energy_spend_ngn: number;
  plant_energy_cost_per_ton_ngn: number;
  benchmark_energy_cost_per_ton_ngn: number;
  benchmark_scrap_rate_pct: number;
  diesel_share_pct: number;
  excess_energy_loss_ngn: number;
  annual_scrap_loss_ngn: number;
  total_recoverable_loss_ngn: number;
  flags: DiagnosticFlag[];
  engine_mode: EngineMode;
}

export interface PrototypeIntakeInput {
  title: string;
  department: string;
  lead_researcher: string;
  trl_level: number;
  ethics_cleared: boolean;
  sectors: SectorName[];
  summary: string;
  energy_gain_ratio: number;
  scrap_reduction_ratio: number;
  pilot_cost_ngn: number;
  image_url?: string | null;
}

export interface ResearchPrototype extends PrototypeIntakeInput {
  id: string;
  capability_tags: string[];
  data_source: DataSource;
  is_commercial_ready: boolean;
}

export interface MatchResult {
  prototype: ResearchPrototype;
  fit_score: number;
  tag_score: number;
  sector_score: number;
  payback_score: number;
  matched_tags: string[];
  projected_annual_savings_ngn: number;
  payback_months: number;
  match_rationale: string;
}

export interface PresetsResponse {
  factories: FactoryChallenge[];
  prototypes: ResearchPrototype[];
  benchmarks: Record<SectorName, SectorBenchmark>;
}

export interface AnalyzeResponse {
  challenge: FactoryChallenge;
  diagnostic: RECPDiagnostic;
  matches: MatchResult[];
}

export type ContractStatus = "DRAFT" | "EXPORTED_PDF";

export interface PilotContractRecord {
  id: string;
  dossier_ref: string;
  company_name: string;
  sector: SectorName;
  prototype_id: string;
  prototype_title: string;
  lead_researcher: string;
  funding_scheme: FundingScheme;
  total_budget_ngn: number;
  grant_or_loan_share_ngn: number;
  factory_copay_ngn: number;
  net_payback_months: number;
  status: ContractStatus;
  data_source: DataSource;
  created_at: string;
  exported_at: string | null;
}

export interface AuthUser {
  email: string;
  name: string;
  role: string;
}

