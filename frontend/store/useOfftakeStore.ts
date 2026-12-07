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
  EngineMode,
  FactoryChallenge,
  FactoryChallengeInput,
  FundingScheme,
  MatchResult,
  PrototypeIntakeInput,
  RECPDiagnostic,
  ResearchPrototype,
  SectorBenchmark,
  SectorName,
} from "@/types/offtake";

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
  factories: FactoryChallenge[];
  prototypes: ResearchPrototype[];
  benchmarks: Record<SectorName, SectorBenchmark>;
  selectedPresetId: string;
  form: FactoryChallengeInput;
  activeChallenge: FactoryChallenge;
  diagnostic: RECPDiagnostic;
  matches: MatchResult[];
  selectedMatchId: string | null;
  fundingScheme: FundingScheme;
  intakeModalOpen: boolean;
  dossierPreviewOpen: boolean;
  lastOnboardedPrototype: ResearchPrototype | null;

  initialize: () => Promise<void>;
  selectPreset: (presetId: string) => Promise<void>;
  updateFormField: <K extends keyof FactoryChallengeInput>(
    field: K,
    value: FactoryChallengeInput[K]
  ) => void;
  runDiagnostic: () => Promise<void>;
  onboardPrototype: (input: PrototypeIntakeInput) => Promise<ResearchPrototype>;
  selectMatch: (prototypeId: string) => void;
  setFundingScheme: (scheme: FundingScheme) => void;
  setIntakeModalOpen: (open: boolean) => void;
  setDossierPreviewOpen: (open: boolean) => void;
  clearLastOnboarded: () => void;
}

export const useOfftakeStore = create<OfftakeState>((set, get) => ({
  engineMode: "LOCAL_OFFLINE",
  isLoading: false,
  isInitialized: false,
  factories: PRESET_FACTORIES,
  prototypes: PRESET_PROTOTYPES,
  benchmarks: SECTOR_BENCHMARKS,
  selectedPresetId: initialFactory.id,
  form: initialForm,
  activeChallenge: initialFactory,
  diagnostic: initialDiagnostic,
  matches: initialMatches,
  selectedMatchId: initialMatches[0]?.prototype.id ?? null,
  fundingScheme: "LASRIC_50_50",
  intakeModalOpen: false,
  dossierPreviewOpen: false,
  lastOnboardedPrototype: null,

  initialize: async () => {
    if (get().isInitialized) return;
    set({ isLoading: true });
    try {
      const presets = await fetchPresetsFromApi();
      const firstFactory = presets.factories[0] ?? PRESET_FACTORIES[0];
      const nextForm = toChallengeInput(firstFactory);
      const result = await diagnoseViaApi(nextForm);
      set({
        engineMode: result.diagnostic.engine_mode,
        factories: presets.factories,
        prototypes: presets.prototypes,
        benchmarks: presets.benchmarks,
        selectedPresetId: firstFactory.id,
        form: nextForm,
        activeChallenge: result.challenge,
        diagnostic: result.diagnostic,
        matches: result.matches,
        selectedMatchId: result.matches[0]?.prototype.id ?? null,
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

  selectPreset: async (presetId: string) => {
    const preset = get().factories.find((f) => f.id === presetId);
    if (!preset) return;
    const nextForm = toChallengeInput(preset);
    set({ selectedPresetId: presetId, form: nextForm });
    await get().runDiagnostic();
  },

  updateFormField: (field, value) => {
    set((state) => ({
      selectedPresetId: "custom-live",
      form: {
        ...state.form,
        [field]: value,
        data_source: field === "data_source" ? (value as FactoryChallengeInput["data_source"]) : "LIVE_INTAKE",
      },
    }));
  },

  runDiagnostic: async () => {
    const { form, prototypes, benchmarks } = get();
    set({ isLoading: true });
    try {
      const result = await diagnoseViaApi(form);
      set({
        engineMode: result.diagnostic.engine_mode,
        activeChallenge: result.challenge,
        diagnostic: result.diagnostic,
        matches: result.matches,
        selectedMatchId: result.matches[0]?.prototype.id ?? null,
        isLoading: false,
      });
    } catch {
      const localResult = runLocalAnalyze(form, prototypes, benchmarks);
      set({
        engineMode: "LOCAL_OFFLINE",
        activeChallenge: localResult.challenge,
        diagnostic: localResult.diagnostic,
        matches: localResult.matches,
        selectedMatchId: localResult.matches[0]?.prototype.id ?? null,
        isLoading: false,
      });
    }
  },

  onboardPrototype: async (input: PrototypeIntakeInput) => {
    set({ isLoading: true });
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

    await get().runDiagnostic();
    if (created.is_commercial_ready) {
      const inMatches = get().matches.some((m) => m.prototype.id === created.id);
      if (inMatches) {
        set({ selectedMatchId: created.id });
      }
    }
    return created;
  },

  selectMatch: (prototypeId: string) => {
    set({ selectedMatchId: prototypeId });
  },

  setFundingScheme: (scheme: FundingScheme) => {
    set({ fundingScheme: scheme });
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
}));
