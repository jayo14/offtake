import pytest

from app.schemas.offtake import FactoryChallengeInput
from app.services.recp_engine import RECPDiagnosticEngine


def test_recp_engine_computes_exact_prd_formulas() -> None:
    """Verify deterministic arithmetic matches PRD Section 6.2 equations."""
    engine = RECPDiagnosticEngine()
    payload = FactoryChallengeInput(
        company_name="Ikorodu Polymer Test Plant",
        sector="Plastics & Packaging",
        location="Ikorodu",
        monthly_diesel_ngn=15_000_000.0,
        monthly_grid_ngn=5_000_000.0,
        monthly_output_tons=100.0,
        unit_value_ngn=1_000_000.0,
        scrap_rate_pct=6.2,
        problem_narrative="Thermal drift on extruder barrel and nozzle clogging.",
    )

    result = engine.diagnose(payload)

    # E_annual = (15M + 5M) * 12 = 240M
    assert result.annual_energy_spend_ngn == 240_000_000.0
    # I_plant = 20M / 100 = 200,000 NGN/ton; I_bench = 92,000
    assert result.plant_energy_cost_per_ton_ngn == 200_000.0
    # L_energy = 240M * ((200,000 - 92,000) / 200,000) = 240M * 0.54 = 129.6M
    assert result.excess_energy_loss_ngn == pytest.approx(129_600_000.0)
    # L_scrap = (100 * 12 * 1M) * ((6.2 - 3.2) / 100) = 1.2B * 0.03 = 36M
    assert result.annual_scrap_loss_ngn == pytest.approx(36_000_000.0)
    assert result.total_recoverable_loss_ngn == pytest.approx(165_600_000.0)
    # Diesel share = 15M / 20M = 75% > 66% -> all 3 flags raised
    flag_codes = {f.code for f in result.flags}
    assert flag_codes == {
        "HIGH_DIESEL_DEPENDENCY",
        "EXCESS_ENERGY_INTENSITY",
        "EXCESS_SCRAP_RATE",
    }


def test_recp_engine_uses_baseline_headroom_when_below_benchmark() -> None:
    """Verify 8% energy headroom and 0.5% min scrap variance when plant beats benchmark."""
    engine = RECPDiagnosticEngine()
    payload = FactoryChallengeInput(
        company_name="Efficient Agro Plant",
        sector="Food & Agro-Processing",
        location="Ikeja",
        monthly_diesel_ngn=2_000_000.0,
        monthly_grid_ngn=3_000_000.0,
        monthly_output_tons=100.0,
        unit_value_ngn=500_000.0,
        scrap_rate_pct=3.5,  # below 4.0% benchmark
        problem_narrative="Minor dryer moisture check.",
    )

    result = engine.diagnose(payload)

    # E_annual = 60M; I_plant = 50,000 <= 68,000 -> L_energy = 60M * 0.08 = 4.8M
    assert result.excess_energy_loss_ngn == pytest.approx(4_800_000.0)
    # L_scrap = (100 * 12 * 500k) * (0.5 / 100) = 600M * 0.005 = 3.0M
    assert result.annual_scrap_loss_ngn == pytest.approx(3_000_000.0)
    assert result.flags == []
