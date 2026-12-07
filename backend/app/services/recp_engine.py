from app.data.benchmarks import SECTOR_BENCHMARKS
from app.schemas.offtake import (
    DiagnosticFlag,
    FactoryChallengeInput,
    RECPDiagnostic,
    SectorBenchmark,
    SectorName,
)


class RECPDiagnosticEngine:
    """Pure-arithmetic ISO 50001 / RECP financial leak diagnostic engine (zero LLM math)."""

    DIESEL_DEPENDENCY_THRESHOLD_PCT = 66.0
    BASELINE_EFFICIENCY_HEADROOM_RATIO = 0.08
    MIN_SCRAP_VARIANCE_PCT = 0.5

    def __init__(self, benchmarks: dict[SectorName, SectorBenchmark] | None = None) -> None:
        self._benchmarks = benchmarks or SECTOR_BENCHMARKS

    def diagnose(self, payload: FactoryChallengeInput) -> RECPDiagnostic:
        """Compute deterministic annual energy/scrap losses and ISO 50001 flags."""
        benchmark = self._benchmarks[payload.sector]
        monthly_energy = payload.monthly_diesel_ngn + payload.monthly_grid_ngn

        annual_energy_spend = monthly_energy * 12.0
        plant_energy_per_ton = monthly_energy / payload.monthly_output_tons
        diesel_share_pct = (
            (payload.monthly_diesel_ngn / monthly_energy) * 100.0 if monthly_energy > 0 else 0.0
        )

        excess_energy_loss = self._compute_excess_energy_loss(
            annual_energy_spend=annual_energy_spend,
            plant_energy_per_ton=plant_energy_per_ton,
            benchmark_energy_per_ton=benchmark.benchmark_energy_cost_per_ton_ngn,
        )

        annual_scrap_loss = self._compute_annual_scrap_loss(
            monthly_output_tons=payload.monthly_output_tons,
            unit_value_ngn=payload.unit_value_ngn,
            scrap_rate_pct=payload.scrap_rate_pct,
            benchmark_scrap_rate_pct=benchmark.benchmark_scrap_rate_pct,
        )

        total_recoverable_loss = excess_energy_loss + annual_scrap_loss
        flags = self._evaluate_flags(
            diesel_share_pct=diesel_share_pct,
            plant_energy_per_ton=plant_energy_per_ton,
            scrap_rate_pct=payload.scrap_rate_pct,
            benchmark=benchmark,
        )

        return RECPDiagnostic(
            annual_energy_spend_ngn=round(annual_energy_spend, 2),
            plant_energy_cost_per_ton_ngn=round(plant_energy_per_ton, 2),
            benchmark_energy_cost_per_ton_ngn=benchmark.benchmark_energy_cost_per_ton_ngn,
            benchmark_scrap_rate_pct=benchmark.benchmark_scrap_rate_pct,
            diesel_share_pct=round(diesel_share_pct, 1),
            excess_energy_loss_ngn=round(excess_energy_loss, 2),
            annual_scrap_loss_ngn=round(annual_scrap_loss, 2),
            total_recoverable_loss_ngn=round(total_recoverable_loss, 2),
            flags=flags,
            engine_mode="FASTAPI_LIVE",
        )

    def _compute_excess_energy_loss(
        self,
        *,
        annual_energy_spend: float,
        plant_energy_per_ton: float,
        benchmark_energy_per_ton: float,
    ) -> float:
        if plant_energy_per_ton > benchmark_energy_per_ton and plant_energy_per_ton > 0:
            excess_ratio = (plant_energy_per_ton - benchmark_energy_per_ton) / plant_energy_per_ton
            return annual_energy_spend * excess_ratio
        return annual_energy_spend * self.BASELINE_EFFICIENCY_HEADROOM_RATIO

    def _compute_annual_scrap_loss(
        self,
        *,
        monthly_output_tons: float,
        unit_value_ngn: float,
        scrap_rate_pct: float,
        benchmark_scrap_rate_pct: float,
    ) -> float:
        annual_output_value = monthly_output_tons * 12.0 * unit_value_ngn
        excess_scrap_pct = max(
            self.MIN_SCRAP_VARIANCE_PCT,
            scrap_rate_pct - benchmark_scrap_rate_pct,
        )
        return annual_output_value * (excess_scrap_pct / 100.0)

    def _evaluate_flags(
        self,
        *,
        diesel_share_pct: float,
        plant_energy_per_ton: float,
        scrap_rate_pct: float,
        benchmark: SectorBenchmark,
    ) -> list[DiagnosticFlag]:
        flags: list[DiagnosticFlag] = []

        if diesel_share_pct > self.DIESEL_DEPENDENCY_THRESHOLD_PCT:
            flags.append(
                DiagnosticFlag(
                    code="HIGH_DIESEL_DEPENDENCY",
                    severity="CRITICAL",
                    message=(
                        f"Captive diesel accounts for {diesel_share_pct:.1f}% of energy spend "
                        f"(> {self.DIESEL_DEPENDENCY_THRESHOLD_PCT:.0f}% ISO 50001 risk threshold)."
                    ),
                )
            )

        if plant_energy_per_ton > benchmark.benchmark_energy_cost_per_ton_ngn:
            flags.append(
                DiagnosticFlag(
                    code="EXCESS_ENERGY_INTENSITY",
                    severity="WARNING",
                    message=(
                        f"Specific energy cost (₦{plant_energy_per_ton:,.0f}/ton) exceeds "
                        f"{benchmark.sector} benchmark "
                        f"(₦{benchmark.benchmark_energy_cost_per_ton_ngn:,.0f}/ton)."
                    ),
                )
            )

        if scrap_rate_pct > benchmark.benchmark_scrap_rate_pct:
            flags.append(
                DiagnosticFlag(
                    code="EXCESS_SCRAP_RATE",
                    severity="WARNING",
                    message=(
                        f"Plant scrap rate ({scrap_rate_pct:.1f}%) exceeds {benchmark.sector} "
                        f"target ({benchmark.benchmark_scrap_rate_pct:.1f}%)."
                    ),
                )
            )

        return flags
