# Personas, Stakeholders & User Interactions

This document details **who uses Offtake**, their operational context, and **how they interact** with the 3-column executive workspace and modals across v1.0 (LRIDF 2026 Live Release) and v1.5+ (Joint Pilot Cohort).

---

## 1. Primary Personas & Ecosystem Actors

### Persona 1: Factory Operations & Energy Manager *(Primary Commercial Offtaker)*
* **Who they are:** Operations Director, Plant Manager, or Chief Engineer at a 50–500 staff manufacturing plant in Ikorodu Industrial Estate, Ikeja (Oba Akran), or Agbara/Ogun State.
* **Sectors:** Plastics & Packaging, Food & Agro-Processing, Metal & Fabrication, Chemicals & Paints.
* **Operational Reality:** Spends ₦10M–₦26M/month on captive diesel and grid power; loses 6%–12% of raw materials to scrap/thermal drift; faces 8–14 week FX delays for imported spare parts.
* **Pain Points:** Distrusts unvetted student projects; lacks time/budget for manual ISO 50001 consultant audits; needs sub-6-month payback and strict IP/NDA protection before granting shop-floor access.
* **Job to Be Done (JTBD):** Quantify annual Naira losses in under 3 minutes, review vetted local engineering retrofits ranked by payback speed, and export a low-risk 30-day NDA-protected pilot contract.

### Persona 2: University Principal Investigator / Prototype Team Lead *(R&D Supply Side)*
* **Who they are:** LASUSTECH faculty researcher or final-year engineering/applied-science team exhibiting a TRL 4–6 prototype at LRIDF 2026.
* **Operational Reality:** Bound by LASUSTECH's mandatory Research Ethics Committee clearance policy (instituted March 2026) and COREN accreditation standards.
* **Pain Points:** Has a working lab prototype but lacks direct access to MAN factory buyers, industrial techno-economic pricing, and formal pilot agreements required to unlock LASRIC seed grants.
* **Job to Be Done (JTBD):** Onboard prototype capabilities in plain industrial terms during the fair, prove commercial readiness (TRL + Ethics), and watch their prototype match live against high-loss factory bottlenecks.

### Persona 3: Institutional Gatekeeper & Grant/PMU Evaluator *(Ecosystem Enabler)*
* **Who they are:**
  * **MAN GEF-UNIDO IEE & RECP Training Centre Coordinator** (overseeing 68 certified ISO 50001/14001 Lead Auditors and 5 unaddressed manufacturing sectors).
  * **LASUSTECH Directorate of Research, Innovation & Development (DRID)** lead (operationalising the 11 Sept 2026 MAN–LASUSTECH MoU).
  * **LASRIC Technical Reviewer** (deploying ₦800M–₦1B in state innovation seed grants).
  * **SAIL Innovation Lab Programme Manager** (overseeing Senator Abiru's ₦300M 6% concessional loan pool for 1,000 Lagos East MSMEs).
* **Pain Points:** No standardized baseline linking factory RECP loss to university prototype readiness across institutions.
* **Job to Be Done (JTBD):** Audit standardized RECP baselines, enforce the TRL/Ethics Commercial Readiness Gate, and track pilot-to-commercialisation conversion with bankable 50/50 co-funding dossiers.

### Supporting Actors
* **Offtake Commercial Desk:** Co-signs the 30-Day Pilot SoW, manages pilot facilitation (5% origination fee), and coordinates Week 1–4 validation.
* **LASUSTECH Research Ethics Committee:** Issues the mandatory ethics clearance boolean checked by the Commercial Readiness Gate.

---

## 2. How Users Interact with the Application (3-Column Workspace)

```mermaid
flowchart TB
    TopBar["Top Executive Bar\nOT Monogram | MAN x LASUSTECH Pill | Engine Status (FASTAPI LIVE / LOCAL OFFLINE) | + Onboard Fair Prototype"]

    subgraph Workspace["3-Column Executive Workspace"]
        Left["Left Rail (4 Cols): Factory Bottleneck Intake\n- 4 MAN Sector Presets\n- Diesel / Grid / Output / Unit Value / Scrap Inputs\n- Shop-Floor Narrative Box\n- Run RECP Diagnostic & Match R&D CTA"]
        Center["Center Stage (5 Cols): RECP Diagnostic & Ranked Matches\n- 3 Hero KPIs (Annual Loss, Excess Energy, Scrap Loss)\n- Automated ISO 50001 Diagnostic Flags\n- Top 3 Ethics-Cleared Matches (Fit Score 0-98, Payback Months)"]
        Right["Right Rail (3 Cols): Offtake Contract & Grant Packet\n- Selected Deal Summary\n- 50/50 LASRIC Grant vs Factory Co-Pay\n- Net Payback & MoU NDA/IP Clauses\n- Export 30-Day Pilot SoW & LASRIC PDF"]
    end

    Modal["Live Fair Exhibitor Intake Modal\n- Title, Dept, Lead, Sector, TRL (1-9), Cost (NGN), Abstract\n- Ethics Cleared Checkbox\n- Immediate Gate Check & Live Re-Ranking"]

    TopBar --> Workspace
    TopBar -- "Click + Onboard Fair Prototype" --> Modal
    Modal -- "Submit Eligible (TRL >= 4 & Ethics)" --> Center
```

---

## 3. Core User Journeys

### Journey A: Factory Bottleneck → RECP Diagnosis → 30-Day Pilot Export (< 3 Minutes)
*Primary Users: Persona 1 (Factory Manager) & Persona 3 (Gatekeeper)*

1. **Preset or Live Input (Left Rail):** User selects one of 4 pre-seeded MAN industrial presets (e.g., *Ikorodu Polymer & Extrusion Works Ltd*, tagged `SIMULATED BENCHMARK`) or enters live plant utility/output/scrap figures and a shop-floor bottleneck narrative.
2. **Diagnostic Execution:** Clicking **"Run RECP Diagnostic & Match R&D"** triggers hybrid tag extraction and deterministic ISO 50001 RECP math (`< 500ms` locally or `< 2.5s` via API).
3. **Financial Leak & Flag Inspection (Center Stage):** User reviews Total Recoverable Annual Loss (₦/yr), split into Excess Energy Burn and Scrap Margin Loss, plus plain-English ISO 50001 flags (e.g., captive diesel > 66%).
4. **Payback-Ranked Offtake Review (Center Stage):** User compares the top 3 eligible prototypes (`ethics_cleared == true` and `trl_level >= 4`), inspecting `fit_score`, projected annual savings, and payback months.
5. **Dossier Generation & PDF Export (Right Rail):** Selecting a match populates the 50/50 LASRIC Grant / Factory Co-Pay breakdown and net payback period. Clicking **"Export 30-Day Pilot SoW & LASRIC PDF"** opens a clean `@media print` A4 contract ready for physical signature or PDF export.

### Journey B: Live Fair Exhibitor Prototype Onboarding (Auditorium Floor)
*Primary Users: Persona 2 (LASUSTECH Researcher) & Demo Facilitator*

1. **Modal Trigger:** User clicks **"+ Onboard Fair Prototype"** in the Top Executive Bar.
2. **Structured Entry:** Exhibitor enters project title, LASUSTECH department, lead researcher, target sector, TRL (1–9), estimated pilot cost (₦), technical abstract, and Research Ethics Committee clearance status.
3. **Commercial Readiness Gate:**
   - If `trl_level >= 4` **and** `ethics_cleared == true`: Prototype is badged `LIVE FAIR INTAKE`, inserted at the top of the registry, and **immediately re-ranks** against the active factory bottleneck in the Center Stage.
   - If `trl_level < 4` **or** `ethics_cleared == false`: Prototype is saved as *Pre-Commercial* and **blocked from factory matching**, demonstrating institutional quality control to industrialists.

---

## 4. Persona-to-Feature Interaction Matrix

| Feature / Module | Persona 1: Factory Manager | Persona 2: LASUSTECH Researcher | Persona 3: Gatekeeper (MAN / DRID / LASRIC / SAIL) |
| :--- | :--- | :--- | :--- |
| **Benchmark Presets & Utility Intake (`FR-1`)** | Inputs plant diesel, grid, tonnage, scrap & narrative | Views active factory demand profile | Runs complimentary clinics on member plants |
| **RECP Financial Diagnostic (`FR-2`)** | Inspects Naira loss & ISO 50001 flags | Understands buyer's economic pain | Audits standardized baseline across sectors |
| **Live Fair Prototype Intake (`FR-3`)** | — | Registers TRL 4–6 exhibit live on fair floor | Verifies `LIVE FAIR INTAKE` provenance & Ethics gate |
| **Commercial Readiness Gate (`FR-3.2`)** | Protected from unvetted TRL < 4 projects | Incentivized to secure Ethics & TRL >= 4 | Enforces March 2026 LASUSTECH Ethics Policy |
| **Payback-Ranked Matchmaking (`FR-4`)** | Evaluates top 3 matches by payback months | Sees commercial fit score & match rationale | Identifies highest-ROI R&D-to-factory pairings |
| **30-Day Pilot SoW & PDF Export (`FR-5`)** | Reviews 50/50 co-pay, NDA/IP & signs Week 1 | Reviews 4-week milestones & signs with DRID | Underwrites LASRIC grant / 6% SAIL MSME loan |
| **Offline Mode & Badges (`FR-6`)** | Sees `SIMULATED BENCHMARK` vs `LIVE` clarity | Demos reliably even if venue Wi-Fi drops | Trusts zero-fabricated-traction governance |
