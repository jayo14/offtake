from typing import Literal

from pydantic import BaseModel, Field, computed_field

SectorName = Literal[
    "Plastics & Packaging",
    "Food & Agro-Processing",
    "Metal & Fabrication",
    "Chemicals & Paints",
    "Plastics, Rubber & Foam",
    "Pulp, Paper, Printing & Publishing",
    "Electrical & Electronics",
    "Non-Metallic Mineral Products",
    "Motor Vehicle & Miscellaneous Assembly",
]

DataSource = Literal["SIMULATED_BENCHMARK", "LIVE_INTAKE"]
EngineMode = Literal["FASTAPI_LIVE", "LOCAL_OFFLINE"]
FlagSeverity = Literal["WARNING", "CRITICAL"]


class SectorBenchmark(BaseModel):
    """MAN sectoral reference baseline for energy cost and scrap rate."""

    sector: SectorName
    benchmark_energy_cost_per_ton_ngn: float = Field(..., gt=0)
    benchmark_scrap_rate_pct: float = Field(..., ge=0, le=100)
    primary_unit_operations: str


class FactoryChallengeInput(BaseModel):
    """Input payload for running an ISO 50001 / RECP factory diagnostic."""

    company_name: str = Field(..., min_length=2, max_length=160)
    sector: SectorName
    location: str = Field(..., min_length=2, max_length=120)
    monthly_diesel_ngn: float = Field(..., ge=0)
    monthly_grid_ngn: float = Field(..., ge=0)
    monthly_output_tons: float = Field(..., gt=0)
    unit_value_ngn: float = Field(..., gt=0)
    scrap_rate_pct: float = Field(..., ge=0, le=100)
    problem_narrative: str = Field(..., min_length=3, max_length=2000)
    data_source: DataSource = "LIVE_INTAKE"


class FactoryChallenge(FactoryChallengeInput):
    """Persisted or preset factory challenge enriched with extracted tags."""

    id: str
    extracted_tags: list[str] = Field(default_factory=list)
    tag_extraction_source: Literal["LLM", "DETERMINISTIC_FALLBACK"] = "DETERMINISTIC_FALLBACK"


class DiagnosticFlag(BaseModel):
    """Automated ISO 50001 operational alert."""

    code: Literal["HIGH_DIESEL_DEPENDENCY", "EXCESS_ENERGY_INTENSITY", "EXCESS_SCRAP_RATE"]
    severity: FlagSeverity
    message: str


class RECPDiagnostic(BaseModel):
    """Deterministic ISO 50001 / RECP financial leak diagnostic result."""

    annual_energy_spend_ngn: float
    plant_energy_cost_per_ton_ngn: float
    benchmark_energy_cost_per_ton_ngn: float
    benchmark_scrap_rate_pct: float
    diesel_share_pct: float
    excess_energy_loss_ngn: float
    annual_scrap_loss_ngn: float
    total_recoverable_loss_ngn: float
    flags: list[DiagnosticFlag] = Field(default_factory=list)
    engine_mode: EngineMode = "FASTAPI_LIVE"


class PrototypeIntakeInput(BaseModel):
    """Input payload for onboarding a LASUSTECH / LRIDF 2026 prototype."""

    title: str = Field(..., min_length=3, max_length=180)
    department: str = Field(..., min_length=2, max_length=120)
    lead_researcher: str = Field(..., min_length=2, max_length=120)
    trl_level: int = Field(..., ge=1, le=9)
    ethics_cleared: bool
    sectors: list[SectorName] = Field(..., min_length=1)
    summary: str = Field(..., min_length=10, max_length=2000)
    energy_gain_ratio: float = Field(default=0.35, gt=0, le=0.95)
    scrap_reduction_ratio: float = Field(default=0.30, gt=0, le=0.95)
    pilot_cost_ngn: float = Field(..., gt=0)
    image_url: str | None = None


class ResearchPrototype(PrototypeIntakeInput):
    """Registered R&D prototype with capability tags and commercial readiness state."""

    id: str
    capability_tags: list[str] = Field(default_factory=list)
    data_source: DataSource = "LIVE_INTAKE"

    @computed_field
    @property
    def is_commercial_ready(self) -> bool:
        """Enforces the mandatory Commercial Readiness Gate (TRL >= 4 and Ethics cleared)."""
        return self.ethics_cleared and self.trl_level >= 4


class MatchResult(BaseModel):
    """Payback-ranked prototype match against a diagnosed factory bottleneck."""

    prototype: ResearchPrototype
    fit_score: float = Field(..., ge=0, le=98.0)
    tag_score: float
    sector_score: float
    payback_score: float
    matched_tags: list[str]
    projected_annual_savings_ngn: float
    payback_months: float
    match_rationale: str


class PresetsResponse(BaseModel):
    """Response payload for GET /api/v1/presets."""

    factories: list[FactoryChallenge]
    prototypes: list[ResearchPrototype]
    benchmarks: dict[SectorName, SectorBenchmark]


class AnalyzeResponse(BaseModel):
    """Response payload for POST /api/v1/diagnose."""

    challenge: FactoryChallenge
    diagnostic: RECPDiagnostic
    matches: list[MatchResult]
