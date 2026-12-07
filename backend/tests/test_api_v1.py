from fastapi.testclient import TestClient

from app.api.v1.dependencies import get_repository
from app.main import app
from app.repositories.memory_store import InMemoryRegistryRepository


def _create_isolated_client() -> TestClient:
    repo = InMemoryRegistryRepository()
    app.dependency_overrides[get_repository] = lambda: repo
    return TestClient(app)


def test_get_presets_returns_factories_prototypes_and_benchmarks() -> None:
    client = _create_isolated_client()
    try:
        response = client.get("/api/v1/presets")
        assert response.status_code == 200
        body = response.json()
        assert len(body["factories"]) == 4
        assert len(body["prototypes"]) == 6
        assert "Plastics & Packaging" in body["benchmarks"]
        assert all(f["data_source"] == "SIMULATED_BENCHMARK" for f in body["factories"])
    finally:
        app.dependency_overrides.clear()


def test_post_diagnose_returns_deterministic_audit_and_ranked_matches() -> None:
    client = _create_isolated_client()
    try:
        payload = {
            "company_name": "Ikorodu Live Plastics Ltd",
            "sector": "Plastics & Packaging",
            "location": "Ikorodu",
            "monthly_diesel_ngn": 14_000_000,
            "monthly_grid_ngn": 4_000_000,
            "monthly_output_tons": 130,
            "unit_value_ngn": 1_200_000,
            "scrap_rate_pct": 8.0,
            "problem_narrative": "Extruder thermal drift and nozzle clogging on diesel.",
            "data_source": "LIVE_INTAKE",
        }
        response = client.post("/api/v1/diagnose", json=payload)
        assert response.status_code == 200
        body = response.json()
        assert body["challenge"]["data_source"] == "LIVE_INTAKE"
        assert "extruder" in body["challenge"]["extracted_tags"]
        assert body["diagnostic"]["total_recoverable_loss_ngn"] > 0
        assert len(body["matches"]) == 3
        assert body["matches"][0]["prototype"]["is_commercial_ready"] is True
    finally:
        app.dependency_overrides.clear()


def test_post_prototypes_onboards_live_intake_at_top_and_enforces_gate() -> None:
    client = _create_isolated_client()
    try:
        live_payload = {
            "title": "Smart Extruder Die-Head Thermal Stabiliser",
            "department": "Mechanical Engineering, LASUSTECH",
            "lead_researcher": "Dr. K. Olawale",
            "trl_level": 5,
            "ethics_cleared": True,
            "sectors": ["Plastics & Packaging"],
            "summary": "Retrofittable thermal PID controller for extruder nozzle stability on diesel.",
            "energy_gain_ratio": 0.48,
            "scrap_reduction_ratio": 0.58,
            "pilot_cost_ngn": 2_200_000,
        }
        create_res = client.post("/api/v1/prototypes", json=live_payload)
        assert create_res.status_code == 201
        created = create_res.json()
        assert created["data_source"] == "LIVE_INTAKE"
        assert created["is_commercial_ready"] is True

        presets_res = client.get("/api/v1/presets")
        assert presets_res.json()["prototypes"][0]["id"] == created["id"]

        unready_payload = {
            **live_payload,
            "title": "Unverified Benchtop Idea",
            "trl_level": 2,
            "ethics_cleared": False,
        }
        unready_res = client.post("/api/v1/prototypes", json=unready_payload)
        assert unready_res.status_code == 201
        assert unready_res.json()["is_commercial_ready"] is False
    finally:
        app.dependency_overrides.clear()
