import { create } from "zustand";
import {
  diagnoseViaApi,
  fetchPresetsFromApi,
  onboardPrototypeViaApi,
} from "@/lib/api";
import {
  createLocalPrototype,
  PRESET_FACTORIES,
  PRESET_PROTOTYPES,
  rankLocalMatches,
  runLocalAnalyze,
  runLocalDiagnostic,
  SECTOR_BENCHMARKS,
} from "@/lib/offtakeEngine";
import type {
  AuthUser,
  EngineMode,
  FactoryChallenge,
  FactoryChallengeInput,
  FundingScheme,
  MatchResult,
  PilotContractRecord,
  PrototypeIntakeInput,
  RECPDiagnostic,
  ResearchPrototype,
  SectorBenchmark,
  SectorName,
} from "@/types/offtake";

const AUTH_STORAGE_KEY = "offtake-demo-session";

function toChallengeInput(factory: FactoryChallenge): FactoryChallengeInput {
  return {
    company_name: factory.company_name,
    sector: factory.sector,
    location: factory.location,
    monthly_diesel_ngn: factory.monthly_diesel_ngn,
    monthly_grid_ngn: factory.monthly_grid_ngn,
    monthly_output_tons: factory.monthly_output_tons,
    unit_value_ngn: factory.unit_value_ngn,
    scrap_rate_pct: factory.scrap_rate_pct,
    problem_narrative: factory.problem_narrative,
    data_source: factory.data_source,
  };
}

export function computeFundingBreakdown(
  totalBudget: number,
  projectedAnnualSavings: number,
  scheme: FundingScheme
) {
  const monthlySavings = projectedAnnualSavings / 12.0;
  let grantOrLoanShare = 0;
  let factoryCopay = totalBudget;
  let schemeLabel = "100% Factory Direct";

  if (scheme === "LASRIC_50_50") {
    grantOrLoanShare = totalBudget * 0.5;
    factoryCopay = totalBudget * 0.5;
    schemeLabel = "50% LASRIC Seed Grant";
  } else if (scheme === "SAIL_6PCT_MSME") {
    grantOrLoanShare = totalBudget * 0.7;
    factoryCopay = totalBudget * 0.3;
    schemeLabel = "70% SAIL 6% MSME Loan";
  }

  const netPaybackMonths =
    monthlySavings > 0 ? factoryCopay / monthlySavings : 99.0;

  return {
    totalBudget,
    grantOrLoanShare,
    factoryCopay,
    netPaybackMonths,
    schemeLabel,
  };
}

const initialFactory = PRESET_FACTORIES[0];
const initialForm = toChallengeInput(initialFactory);
const initialDiagnostic = runLocalDiagnostic(initialForm, SECTOR_BENCHMARKS);
const initialMatches = rankLocalMatches(
  initialFactory,
  initialDiagnostic,
  PRESET_PROTOTYPES
);

interface OfftakeState {
  engineMode: EngineMode;
  isLoading: boolean;
  isInitialized: boolean;
  hasRunDiagnostic: boolean;
  errorMessage: string | null;

  factories: FactoryChallenge[];
  prototypes: ResearchPrototype[];
  benchmarks: Record<SectorName, SectorBenchmark>;

  selectedPresetId: string;
  form: FactoryChallengeInput;
  lastDiagnosedForm: FactoryChallengeInput | null;
  dirtyFields: (keyof FactoryChallengeInput)[];

  activeChallenge: FactoryChallenge;
  diagnostic: RECPDiagnostic;
  matches: MatchResult[];
  selectedMatchId: string | null;
  fundingScheme: FundingScheme;
  contracts: PilotContractRecord[];

  intakeModalOpen: boolean;
  dossierPreviewOpen: boolean;
  lastOnboardedPrototype: ResearchPrototype | null;

  authReady: boolean;
  authUser: AuthUser | null;

  hydrateAuth: () => void;
  signIn: (email: string, password: string) => { ok: boolean; error?: string };
  signOut: () => void;

  initialize: () => Promise<void>;
  selectPreset: (presetId: string) => void;
  updateFormField: <K extends keyof FactoryChallengeInput>(
    field: K,
    value: FactoryChallengeInput[K]
  ) => void;
  resetFormEdits: () => void;
  runDiagnostic: () => Promise<boolean>;
  onboardPrototype: (input: PrototypeIntakeInput) => Promise<ResearchPrototype>;
  selectMatch: (prototypeId: string) => void;
  setFundingScheme: (scheme: FundingScheme) => void;
  saveDraftContract: () => PilotContractRecord | null;
  markContractExported: (contractId?: string) => void;
  setIntakeModalOpen: (open: boolean) => void;
  setDossierPreviewOpen: (open: boolean) => void;
  clearLastOnboarded: () => void;
  clearError: () => void;
}

export const useOfftakeStore = create<OfftakeState>((set, get) => ({
  engineMode: "LOCAL_OFFLINE",
  isLoading: false,
  isInitialized: false,
  hasRunDiagnostic: false,
  errorMessage: null,

  factories: PRESET_FACTORIES,
  prototypes: PRESET_PROTOTYPES,
  benchmarks: SECTOR_BENCHMARKS,

  selectedPresetId: initialFactory.id,
  form: initialForm,
  lastDiagnosedForm: null,
  dirtyFields: [],

  activeChallenge: initialFactory,
  diagnostic: initialDiagnostic,
  matches: initialMatches,
  selectedMatchId: initialMatches[0]?.prototype.id ?? null,
  fundingScheme: "LASRIC_50_50",
  contracts: [],

  intakeModalOpen: false,
  dossierPreviewOpen: false,
  lastOnboardedPrototype: null,

  authReady: false,
  authUser: null,

  hydrateAuth: () => {
    if (typeof window === "undefined") return;
    try {
      const raw = window.localStorage.getItem(AUTH_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as AuthUser;
        if (parsed && parsed.email) {
          set({ authUser: parsed, authReady: true });
          return;
        }
      }
    } catch {
      // Ignore malformed storage
    }
    set({ authUser: null, authReady: true });
  },

  signIn: (email: string, password: string) => {
    const trimmedEmail = email.trim().toLowerCase();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      return { ok: false, error: "Enter a valid work email address." };
    }
    if (password.length < 6) {
      return {
        ok: false,
        error: "Password must be at least 6 characters.",
      };
    }

    const localName = trimmedEmail.split("@")[0].replace(/[._-]+/g, " ");
    const formattedName =
      localName.charAt(0).toUpperCase() + localName.slice(1) || "Plant Lead";

    const user: AuthUser = {
      email: trimmedEmail,
      name: formattedName,
      role: "Factory Operations",
    };

    if (typeof window !== "undefined") {
      window.localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(user));
    }
    set({ authUser: user, authReady: true });
    return { ok: true };
  },

  signOut: () => {
    if (typeof window !== "undefined") {
      window.localStorage.removeItem(AUTH_STORAGE_KEY);
    }
    set({ authUser: null });
  },

  initialize: async () => {
    if (get().isInitialized) return;
    set({ isLoading: true, errorMessage: null });
    try {
      const presets = await fetchPresetsFromApi();
      const firstFactory = presets.factories[0] ?? PRESET_FACTORIES[0];
      const nextForm = get().hasRunDiagnostic
        ? get().form
        : toChallengeInput(firstFactory);
      set({
        engineMode: "FASTAPI_LIVE",
        factories: presets.factories,
        prototypes: presets.prototypes,
        benchmarks: presets.benchmarks,
        selectedPresetId: firstFactory.id,
        form: nextForm,
        isInitialized: true,
        isLoading: false,
      });
    } catch {
      set({
        engineMode: "LOCAL_OFFLINE",
        isInitialized: true,
        isLoading: false,
      });
    }
  },

  selectPreset: (presetId: string) => {
    const preset = get().factories.find((f) => f.id === presetId);
    if (!preset) return;
    const nextForm = toChallengeInput(preset);
    const baseline = get().lastDiagnosedForm;
    const dirtyFields = baseline
      ? (Object.keys(nextForm) as (keyof FactoryChallengeInput)[]).filter(
          (k) => nextForm[k] !== baseline[k]
        )
      : [];
    set({
      selectedPresetId: presetId,
      form: nextForm,
      dirtyFields,
      errorMessage: null,
    });
  },

  updateFormField: (field, value) => {
    set((state) => {
      const nextForm: FactoryChallengeInput = {
        ...state.form,
        [field]: value,
        data_source:
          field === "data_source"
            ? (value as FactoryChallengeInput["data_source"])
            : "LIVE_INTAKE",
      };
      const baseline = state.lastDiagnosedForm;
      const dirtyFields = baseline
        ? (Object.keys(nextForm) as (keyof FactoryChallengeInput)[]).filter(
            (k) => k !== "data_source" && nextForm[k] !== baseline[k]
          )
        : [field];

      return {
        selectedPresetId: "custom-live",
        form: nextForm,
        dirtyFields,
        errorMessage: null,
      };
    });
  },

  resetFormEdits: () => {
    const baseline = get().lastDiagnosedForm;
    if (!baseline) return;
    set({
      form: { ...baseline },
      dirtyFields: [],
      errorMessage: null,
    });
  },

  runDiagnostic: async () => {
    const { form, prototypes, benchmarks } = get();
    if (!form.company_name.trim() || form.monthly_output_tons <= 0 || form.unit_value_ngn <= 0) {
      set({
        errorMessage:
          "Please provide a company name, positive monthly output tonnage, and finished unit value.",
      });
      return false;
    }

    set({ isLoading: true, errorMessage: null });
    try {
      const result = await diagnoseViaApi(form);
      set({
        engineMode: result.diagnostic.engine_mode,
        hasRunDiagnostic: true,
        lastDiagnosedForm: { ...form },
        dirtyFields: [],
        activeChallenge: result.challenge,
        diagnostic: result.diagnostic,
        matches: result.matches,
        selectedMatchId: result.matches[0]?.prototype.id ?? null,
        isLoading: false,
      });
      return true;
    } catch {
      const localResult = runLocalAnalyze(form, prototypes, benchmarks);
      set({
        engineMode: "LOCAL_OFFLINE",
        hasRunDiagnostic: true,
        lastDiagnosedForm: { ...form },
        dirtyFields: [],
        activeChallenge: localResult.challenge,
        diagnostic: localResult.diagnostic,
        matches: localResult.matches,
        selectedMatchId: localResult.matches[0]?.prototype.id ?? null,
        isLoading: false,
      });
      return true;
    }
  },

  onboardPrototype: async (input: PrototypeIntakeInput) => {
    set({ isLoading: true, errorMessage: null });
    let created: ResearchPrototype;
    let nextMode: EngineMode = get().engineMode;

    try {
      created = await onboardPrototypeViaApi(input);
      nextMode = "FASTAPI_LIVE";
    } catch {
      created = createLocalPrototype(input);
      nextMode = "LOCAL_OFFLINE";
    }

    const updatedPrototypes = [created, ...get().prototypes];
    set({
      prototypes: updatedPrototypes,
      engineMode: nextMode,
      lastOnboardedPrototype: created,
    });

    if (get().hasRunDiagnostic) {
      await get().runDiagnostic();
      if (created.is_commercial_ready) {
        const inMatches = get().matches.some((m) => m.prototype.id === created.id);
        if (inMatches) {
          set({ selectedMatchId: created.id });
        }
      }
    } else {
      set({ isLoading: false });
    }
    return created;
  },

  selectMatch: (prototypeId: string) => {
    set({ selectedMatchId: prototypeId });
  },

  setFundingScheme: (scheme: FundingScheme) => {
    set({ fundingScheme: scheme });
  },

  saveDraftContract: () => {
    const {
      hasRunDiagnostic,
      matches,
      selectedMatchId,
      activeChallenge,
      fundingScheme,
      contracts,
    } = get();
    if (!hasRunDiagnostic) return null;
    const match =
      matches.find((m) => m.prototype.id === selectedMatchId) ?? matches[0];
    if (!match) return null;

    const existing = contracts.find(
      (c) =>
        c.company_name === activeChallenge.company_name &&
        c.prototype_id === match.prototype.id &&
        c.funding_scheme === fundingScheme
    );
    if (existing) return existing;

    const breakdown = computeFundingBreakdown(
      match.prototype.pilot_cost_ngn,
      match.projected_annual_savings_ngn,
      fundingScheme
    );
    const refSuffix = match.prototype.id.slice(-6).toUpperCase();
    const record: PilotContractRecord = {
      id: `contract-${Date.now().toString(36)}`,
      dossier_ref: `OT-2026-${refSuffix}`,
      company_name: activeChallenge.company_name,
      sector: activeChallenge.sector,
      prototype_id: match.prototype.id,
      prototype_title: match.prototype.title,
      lead_researcher: match.prototype.lead_researcher,
      funding_scheme: fundingScheme,
      total_budget_ngn: breakdown.totalBudget,
      grant_or_loan_share_ngn: breakdown.grantOrLoanShare,
      factory_copay_ngn: breakdown.factoryCopay,
      net_payback_months: Number(breakdown.netPaybackMonths.toFixed(1)),
      status: "DRAFT",
      data_source:
        activeChallenge.data_source === "SIMULATED_BENCHMARK" ||
        match.prototype.data_source === "SIMULATED_BENCHMARK"
          ? "SIMULATED_BENCHMARK"
          : "LIVE_INTAKE",
      created_at: new Date().toISOString(),
      exported_at: null,
    };

    set({ contracts: [record, ...contracts] });
    return record;
  },

  markContractExported: (contractId?: string) => {
    const record = contractId
      ? get().contracts.find((c) => c.id === contractId)
      : get().saveDraftContract();
    if (!record) return;

    const now = new Date().toISOString();
    set((state) => ({
      contracts: state.contracts.map((c) =>
        c.id === record.id
          ? { ...c, status: "EXPORTED_PDF", exported_at: now }
          : c
      ),
    }));
  },

  setIntakeModalOpen: (open: boolean) => {
    set({ intakeModalOpen: open });
  },

  setDossierPreviewOpen: (open: boolean) => {
    set({ dossierPreviewOpen: open });
  },

  clearLastOnboarded: () => {
    set({ lastOnboardedPrototype: null });
  },

  clearError: () => {
    set({ errorMessage: null });
  },
}));
