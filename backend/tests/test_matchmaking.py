from app.data.benchmarks import PRESET_FACTORIES, PRESET_PROTOTYPES
from app.services.matchmaking import MatchmakingEngine
from app.services.recp_engine import RECPDiagnosticEngine


def test_commercial_readiness_gate_excludes_unready_prototypes() -> None:
    """Prototypes with TRL < 4 or ethics_cleared=False must never appear in matches."""
    challenge = PRESET_FACTORIES[0]
    diagnostic = RECPDiagnosticEngine().diagnose(challenge)
    engine = MatchmakingEngine()

    matches = engine.rank_matches(
        challenge=challenge,
        diagnostic=diagnostic,
        prototypes=PRESET_PROTOTYPES,
        limit=10,
    )

    returned_ids = {m.prototype.id for m in matches}
    assert "sim-proto-unready-concept" not in returned_ids
    assert all(m.prototype.is_commercial_ready for m in matches)


def test_matchmaking_ranks_direct_sector_and_tag_match_first() -> None:
    """Ikorodu Polymer factory should rank the PID Extruder prototype #1."""
    challenge = PRESET_FACTORIES[0]
    diagnostic = RECPDiagnosticEngine().diagnose(challenge)
    engine = MatchmakingEngine()

    matches = engine.rank_matches(
        challenge=challenge,
        diagnostic=diagnostic,
        prototypes=PRESET_PROTOTYPES,
        limit=3,
    )

    assert len(matches) == 3
    assert matches[0].prototype.id == "sim-proto-thermal-extruder"
    assert matches[0].fit_score <= 98.0
    assert matches[0].payback_months > 0
    assert matches[0].fit_score >= matches[1].fit_score >= matches[2].fit_score
