# Entity Relationship Diagram (ERD) & Data Model

This document defines the relational data model for **Offtake**, derived from [offtake_master_prd.md](../offtake_master_prd.md) (Sections 5, 6, and 7). It covers the **v1.0 LRIDF 2026 MVP** core entities as well as the **v1.5 / v2.0** extensions for multi-user institutional workspaces, digital MoU sign-off, and shop-floor MRV telemetry.

---

## 1. Mermaid Entity Relationship Diagram

```mermaid
erDiagram
    SECTOR_BENCHMARK {
        string sector_code PK
        string sector_name UK
        numeric benchmark_energy_cost_per_ton_ngn
        numeric benchmark_scrap_rate_pct
        text primary_unit_operations
        timestamp updated_at
    }

    ORGANIZATION {
        uuid id PK
        string name
        string org_type "FACTORY | UNIVERSITY | INSTITUTION | FUNDER"
        string sector_code FK
        string location
        string membership_ref "e.g. MAN Member / LASUSTECH / LASRIC / SAIL"
        timestamp created_at
    }

    USER_ACCOUNT {
        uuid id PK
        uuid organization_id FK
        string full_name
        string email UK
        string role "FACTORY_MANAGER | RESEARCHER | GATEKEEPER | ADMIN"
        string accreditation_id "e.g. COREN / ISO50001 Auditor ID"
        timestamp created_at
    }

    FACTORY_CHALLENGE {
        uuid id PK
        uuid organization_id FK
        uuid submitted_by_user_id FK
        string sector_code FK
        string company_name
        string location
        numeric monthly_diesel_ngn
        numeric monthly_grid_ngn
        numeric monthly_output_tons
        numeric unit_value_ngn
        numeric scrap_rate_pct
        text problem_narrative
        jsonb extracted_tags
        string tag_extraction_source "LLM | DETERMINISTIC_FALLBACK"
        string data_source "SIMULATED_BENCHMARK | LIVE_INTAKE"
        timestamp created_at
    }

    RECP_DIAGNOSTIC {
        uuid id PK
        uuid factory_challenge_id FK
        numeric annual_energy_spend_ngn
        numeric plant_energy_cost_per_ton_ngn
        numeric diesel_share_pct
        numeric excess_energy_loss_ngn
        numeric annual_scrap_loss_ngn
        numeric total_recoverable_loss_ngn
        string engine_mode "FASTAPI_LIVE | LOCAL_OFFLINE"
        timestamp computed_at
    }

    DIAGNOSTIC_FLAG {
        uuid id PK
        uuid recp_diagnostic_id FK
        string flag_code "HIGH_DIESEL_DEPENDENCY | EXCESS_ENERGY_INTENSITY | EXCESS_SCRAP_RATE"
        string severity "WARNING | CRITICAL"
        text message
    }

    RESEARCH_PROTOTYPE {
        uuid id PK
        uuid organization_id FK
        uuid lead_user_id FK
        string title
        string department
        string lead_researcher
        int trl_level "1 to 9"
        boolean ethics_cleared
        boolean is_commercial_ready "trl_level >= 4 AND ethics_cleared"
        jsonb target_sectors
        jsonb capability_tags
        text summary
        numeric energy_gain_ratio
        numeric scrap_reduction_ratio
        numeric pilot_cost_ngn
        string data_source "SIMULATED_BENCHMARK | LIVE_INTAKE"
        timestamp created_at
    }

    MATCH_RESULT {
        uuid id PK
        uuid recp_diagnostic_id FK
        uuid research_prototype_id FK
        numeric fit_score "0.0 to 98.0"
        numeric tag_score "0 to 50"
        numeric sector_score "10 or 30"
        numeric payback_score "4 to 20"
        numeric projected_annual_savings_ngn
        numeric payback_months
        text match_rationale
        int rank_position
        timestamp created_at
    }

    PILOT_SOW_DOSSIER {
        uuid id PK
        uuid match_result_id FK
        string dossier_ref UK
        string funding_scheme "LASRIC_50_50 | SAIL_6PCT_MSME | SELF_FUNDED"
        numeric total_pilot_budget_ngn
        numeric grant_or_loan_share_ngn
        numeric factory_copay_ngn
        numeric net_factory_payback_months
        string status "DRAFT | EXPORTED_PDF | NDA_SIGNED | ACTIVE_PILOT | COMPLETED"
        string provenance_notice "SIMULATED_BENCHMARK | LIVE_INTAKE"
        jsonb milestones_json
        timestamp created_at
    }

    PILOT_TELEMETRY_LOG {
        uuid id PK
        uuid pilot_sow_dossier_id FK
        int week_number "1 to 4"
        numeric measured_energy_ngn
        numeric measured_scrap_pct
        text milestone_notes
        boolean verified_by_gatekeeper
        timestamp recorded_at
    }

    SECTOR_BENCHMARK ||--o{ FACTORY_CHALLENGE : "benchmarks"
    SECTOR_BENCHMARK ||--o{ ORGANIZATION : "categorizes"
    ORGANIZATION ||--o{ USER_ACCOUNT : "employs"
    ORGANIZATION ||--o{ FACTORY_CHALLENGE : "submits"
    ORGANIZATION ||--o{ RESEARCH_PROTOTYPE : "owns"
    USER_ACCOUNT ||--o{ FACTORY_CHALLENGE : "authors"
    USER_ACCOUNT ||--o{ RESEARCH_PROTOTYPE : "leads"

    FACTORY_CHALLENGE ||--|| RECP_DIAGNOSTIC : "produces"
    RECP_DIAGNOSTIC ||--o{ DIAGNOSTIC_FLAG : "raises"
    RECP_DIAGNOSTIC ||--o{ MATCH_RESULT : "evaluates"
    RESEARCH_PROTOTYPE ||--o{ MATCH_RESULT : "ranked_in"

    MATCH_RESULT ||--o{ PILOT_SOW_DOSSIER : "generates"
    PILOT_SOW_DOSSIER ||--o{ PILOT_TELEMETRY_LOG : "tracks_v2"
```

---

## 2. Entity Specifications & Business Rules

### 2.1 Reference & Identity Entities

| Entity | Phase | Description & Key Constraints |
| :--- | :---: | :--- |
| `SECTOR_BENCHMARK` | **v1.0** | Seeded lookup table for the 4 MAN industrial sectors: **Plastics & Packaging** (₦92,000/ton, 3.2% scrap), **Food & Agro-Processing** (₦68,000/ton, 4.0% scrap), **Metal & Fabrication** (₦115,000/ton, 2.8% scrap), and **Chemicals & Paints** (₦79,000/ton, 2.5% scrap). |
| `ORGANIZATION` | **v1.5+** | Represents MAN member factories, LASUSTECH departments/DRID, LASRIC, MAN GEF-UNIDO Centre, or SAIL Innovation Lab. In v1.0, `company_name` and `department` are stored directly on `FACTORY_CHALLENGE` and `RESEARCH_PROTOTYPE` for frictionless single-screen demos. |
| `USER_ACCOUNT` | **v1.5+** | Multi-user RBAC for Factory Managers, Principal Investigators, and Institutional Gatekeepers (ISO 50001 Lead Auditors / DRID / LASRIC reviewers). |

### 2.2 Core Diagnostic & Matchmaking Entities (v1.0)

| Entity | Key Invariants & Business Rules |
| :--- | :--- |
| `FACTORY_CHALLENGE` | Captures utility & production inputs (`monthly_diesel_ngn`, `monthly_grid_ngn`, `monthly_output_tons`, `unit_value_ngn`, `scrap_rate_pct`) and free-text `problem_narrative`. `extracted_tags` stores normalized engineering tags (`thermal`, `extruder`, `diesel`, `nozzle`, `dryer`, `moisture`, `compressor`, `leak`, `viscosity`, `counterfeit`, etc.). `data_source` must be `SIMULATED_BENCHMARK` or `LIVE_INTAKE`. |
| `RECP_DIAGNOSTIC` | **100% Deterministic.** Computed strictly via arithmetic formulas in Python (`FastAPI`) or TypeScript (`offtakeEngine.ts`). Never populated by an LLM. Records `diesel_share_pct`, `excess_energy_loss_ngn`, `annual_scrap_loss_ngn`, and `total_recoverable_loss_ngn`. |
| `DIAGNOSTIC_FLAG` | Generated automatically when thresholds trigger: e.g., `HIGH_DIESEL_DEPENDENCY` when captive diesel exceeds `66%` of total energy spend; `EXCESS_ENERGY_INTENSITY` when plant cost/ton exceeds `SECTOR_BENCHMARK`; `EXCESS_SCRAP_RATE` when scrap exceeds sector target. |
| `RESEARCH_PROTOTYPE` | **Commercial Readiness Gate:** `is_commercial_ready` is `true` **only if** `ethics_cleared == true` AND `trl_level >= 4`. Prototypes failing this gate (e.g., TRL 2 un-cleared concepts) are stored as *Pre-Commercial* and excluded from `MATCH_RESULT` generation. |
| `MATCH_RESULT` | Composite score bounded `[0, 98.0]`: `tag_score` (0–50) + `sector_score` (30 direct / 10 cross-sector) + `payback_score` (4–20, inversely scaled by `payback_months`). Ranked descending; top 3 displayed in UI. |
| `PILOT_SOW_DOSSIER` | Snapshots the selected `MATCH_RESULT` into a 30-day Pilot Scope of Work & Co-Funding Packet (default 50/50 LASRIC grant / factory co-pay). Includes explicit `provenance_notice` (`SIMULATED_BENCHMARK` vs `LIVE_INTAKE`), 4-week milestone schedule, mutual NDA/IP clauses under the Sept 2026 MAN–LASUSTECH MoU, and 3 signature blocks. |

### 2.3 Telemetry & MRV Extension (v2.0)

| Entity | Phase | Description |
| :--- | :---: | :--- |
| `PILOT_TELEMETRY_LOG` | **v2.0** | Captures weekly shop-floor KPIs during the 30-day pilot (Weeks 1–4) for Measurement, Reporting & Verification (MRV), green finance, and industrial carbon credit audits. |

---

## 3. Persistence & Indexing Strategy

* **v1.0 MVP (Auditorium & Local Offline):** In-memory / JSON store backed by deterministic parity in `offtakeEngine.ts` on the frontend so the app works with zero database or network dependency.
* **v1.5 / v2.0 Production (`PostgreSQL + pgvector`):**
  * `GIN` indexes on `FACTORY_CHALLENGE.extracted_tags` and `RESEARCH_PROTOTYPE.capability_tags` / `target_sectors` for fast tag overlap queries.
  * `pgvector` embedding column (optional enhancement on `problem_narrative` and `summary`) for semantic retrieval alongside deterministic tag scoring.
  * `B-Tree` index on `(research_prototype.ethics_cleared, research_prototype.trl_level)` to enforce the Commercial Readiness Gate at query time.
