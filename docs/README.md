# Offtake — Product & Architecture Documentation

**Turning Nigerian Research into Industrial Contracts** — Automated ISO 50001 RECP Factory Diagnostics, R&D Matchmaking & 30-Day Pilot Contracting Engine.

This `docs/` suite translates the [Offtake Master PRD](../offtake_master_prd.md) into concrete data architecture, business process flows, and persona interaction specifications.

---

## Documentation Index

| Document | Purpose | Key Contents |
| :--- | :--- | :--- |
| [erd.md](./erd.md) | **Data Model & ERD** | Mermaid `erDiagram`, core v1.0 tables (`sector_benchmarks`, `factory_challenges`, `recp_diagnostics`, `diagnostic_flags`, `research_prototypes`, `match_results`, `pilot_sow_dossiers`), v1.5+ multi-user/audit extensions, and deterministic vs. vector indexing strategy. |
| [business-flow.md](./business-flow.md) | **Business & System Flows** | End-to-end commercialization pipeline, hybrid LLM/deterministic tag extraction, ISO 50001 RECP math engine, Commercial Readiness Gate (`TRL >= 4` & Ethics), payback-weighted matchmaking, 30-day pilot SoW & 50/50 LASRIC/SAIL co-funding, and offline resilience flow. |
| [personas-and-interactions.md](./personas-and-interactions.md) | **Personas & User Interactions** | Detailed profiles of the 3 primary personas + institutional actors, their Jobs-to-be-Done, 3-column workspace interaction map, Journey A (Factory Intake → PDF Export), Journey B (Live Fair Exhibitor Intake), and provenance/trust guardrails. |

---

## Core Product Guardrails (from PRD v2.0)

1. **Zero Fabricated Traction:** Pre-seeded benchmarks and prototypes always carry explicit `SIMULATED_BENCHMARK` provenance badges; live entries carry `LIVE_INTAKE` (`LIVE FAIR INTAKE`).
2. **Zero LLM Financial Math:** LLMs are strictly sandboxed to extracting engineering tags from unstructured narratives/abstracts (with a 2.5s timeout and deterministic keyword fallback). All Naira losses, energy intensity ratios, and payback months execute deterministically.
3. **No Premature Hardware Dependency:** Day-1 diagnostics require only monthly diesel spend, grid spend, output tonnage, unit value, and scrap rate—zero IoT meters or SCADA needed.
4. **Offline Auditorium Resilience:** Frontend probes `GET /api/v1/presets` with a `1,800ms` timeout and seamlessly falls back to a deterministic TypeScript mirror (`offtakeEngine.ts`) if connectivity drops.
