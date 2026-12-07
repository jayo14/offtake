# Product Requirements Document (PRD): Offtake

**Turning Nigerian Research into Industrial Contracts — Automated ISO 50001 RECP Factory Diagnostics, R&D Matchmaking & 30-Day Pilot Contracting Engine**

| Document Metadata | Specification |
| :--- | :--- |
| **Product Name** | **Offtake** |
| **Document Version** | v2.0 — Comprehensive Master PRD (LRIDF 2026 Launch Edition) |
| **Status** | Approved for Immediate Build & Auditorium Deployment |
| **Target Launch Event** | 2nd LASUSTECH Research, Innovation and Development Fair (LRIDF 2026) — Tuesday, 8 December 2026 |
| **Strategic Alignment** | 11 September 2026 MAN–LASUSTECH Memorandum of Understanding (MoU); MAN GEF-UNIDO IEE & RECP Training Centre; LASRIC Seed Fund; SAIL Innovation Lab MSME Programme |
| **Core Technology Stack** | Python 3.12 (`FastAPI`, `Pydantic v2`, `uv`), PostgreSQL (`pgvector`), Next.js App Router (`TypeScript`, `Tailwind CSS`, `pnpm`) |

---

## 1. Strategic Context & Market Problem

### 1.1 The Industrial-Academic Execution Gap
Nigeria's manufacturing sector and applied-science universities face a structural coordination failure: industrial plants bleed operating margin on preventable energy and material inefficiencies, while university engineering laboratories build functional prototypes that never achieve commercial deployment.

Primary intelligence from 2025–2026 industrial and institutional records defines the exact operating environment **Offtake** is engineered to solve:

1. **Chronic Under-Commercialisation of Domestic R&D:** Nigeria invests less than 0.3% of GDP in research and development compared to a 1.95% global average. At LASUSTECH's maiden research fair (December 2025), Fair Chairman Prof. Gloria N. Elemo explicitly identified why institutional research yields minimal industrial uptake: academic teams present technical abstracts, whereas manufacturers allocate budgets strictly around quantified Naira savings, operational reliability, and capital payback speed.
2. **An Active Institutional Pact Lacking Execution Software:** On **11 September 2026**, Lagos State University of Science and Technology (LASUSTECH) and the Manufacturers Association of Nigeria (MAN) executed a strategic MoU at MAN House, Ikeja, committing both institutions to commercialising locally developed engineering prototypes, innovations, and fabrications. However, no digital infrastructure exists to translate shop-floor factory bottlenecks into scoped university pilot contracts.
3. **Unscaled Factory Energy & Resource Efficiency Diagnostics:** In its Q3 2026 report, MAN documented that its **GEF-UNIDO Industrial Energy Efficiency (IEE) and Resource Efficient and Cleaner Production (RECP)** Training Centre trained over 1,500 factory personnel and certified 68 ISO 50001 / ISO 14001 Lead Auditors across Nigeria, yet **five manufacturing sectoral groups remain unaddressed** due to manual consultant bottlenecks and high upfront diagnostic costs.
4. **Disconnected Innovation Capital & MSME Credit Pools:** LASUSTECH Vice-Chancellor Prof. Olumuyiwa Omotola Odusanya concurrently chairs the **Lagos State Science Research and Innovation Council (LASRIC)** (which has disbursed over ₦800M–₦1B in seed innovation grants), while Senator Mukhail Adetokunbo Abiru's foundation manages a **₦300M 6% concessional loan programme for 1,000 Lagos East MSMEs** alongside **SAIL Innovation Lab** in Ikorodu. Neither capital pool has an automated pipeline linking pre-validated factory buyers to ethics-cleared university prototypes.

### 1.2 Root-Cause Failure Analysis

| Failure Mode | Current Practice | Consequence | Offtake Intervention |
| :--- | :--- | :--- | :--- |
| **Language & Metric Mismatch** | Researchers publish theoretical abstracts; factory managers evaluate Naira/ton cost and payback months. | Promising prototypes stall on exhibition tables after campus fairs end. | Translates utility/scrap numbers into annual Naira losses and ranks prototypes by payback period. |
| **Manual RECP Audit Bottleneck** | Physical walkthroughs by scarce certified Lead Auditors using manual spreadsheets. | Five MAN sectoral groups remain unreached; SMEs cannot afford pre-audit fees. | Software-first ISO 50001 / RECP baseline diagnostic using existing diesel, grid, and scrap logs in under 60 seconds. |
| **Governance & Quality Uncertainty** | Factories fear unvetted student experiments, IP leakage, and indefinite timelines. | Plant directors refuse shop-floor access to local research teams. | Enforces a strict Commercial Readiness Gate (LASUSTECH Research Ethics clearance + TRL $\ge$ 4) and generates a 30-day NDA-protected Pilot Scope of Work. |
| **Upfront Pilot Financing Friction** | Factories hesitate to fund 100% of first-of-a-kind local retrofits out of operating cash. | Pilots die in procurement review despite strong technical merit. | Auto-formats a 50/50 co-funding and 6% concessional credit annex tailored to LASRIC and SAIL MSME underwriting standards. |

---

## 2. Product Vision, Strategic Positioning & Scope

### 2.1 Product Vision & Positioning
* **Category:** Industrial R&D Offtake & Resource-Efficiency Intelligence Platform.
* **Core Brand Idea:** *Turning Nigerian Research into Industrial Contracts.*
* **Strategic Positioning:** **Offtake** is not a campus exhibition directory or generic AI chatbot. It is the commercial transaction layer sitting between Nigerian manufacturers (MAN members and Lagos East MSMEs), applied research institutions (LASUSTECH), and innovation funders (LASRIC, UNIDO PMUs, and development finance programmes).

### 2.2 Phased Release Roadmap

| Release Phase | Target Window | Core Capabilities & Deliverables |
| :--- | :--- | :--- |
| **v1.0 — LRIDF 2026 Functional MVP** | **8 December 2026 (Live Auditorium Release)** | Deterministic ISO 50001 / RECP financial leak diagnostic; 4 simulated MAN industrial presets; verified LASUSTECH prototype registry with TRL/Ethics gate; Live Fair Exhibitor Intake modal; payback-ranked matching; printable A4 **30-Day Pilot Scope of Work & LASRIC Co-Funding PDF**; full offline auditorium fallback mode. |
| **v1.5 — MAN–LASUSTECH Joint Pilot Cohort** | **Days 1–30 Post-Fair (Dec 2026 – Jan 2027)** | Multi-user workspace for MAN GEF-UNIDO Training Centre officers and LASUSTECH Directorate of Research; onboarding of 15+ real LRIDF exhibited prototypes; live diagnostic intake for 5–10 Ikorodu/Ikeja factories; digital signature workflow for pilot MoUs. |
| **v2.0 — Industrial Telemetry & MRV Scale** | **Days 31–90+ (Q1–Q2 2027)** | Automated utility bill OCR ingestion; 30-day shop-floor KPI tracking dashboards; automated Measurement, Reporting & Verification (MRV) logs for green finance and industrial carbon credits; expansion across Ogun, Oyo, and Anambra MAN industrial zones. |

### 2.3 Explicit Non-Goals & Integrity Guardrails (v1.0 MVP)
To preserve executive credibility in front of industrialists, grant chairs, and policymakers, v1.0 enforces four non-negotiable guardrails:
1. **Zero Fabricated Traction:** The software never claims existing paying factory clients, official MAN endorsement, or verified field savings prior to pilot sign-off. All pre-loaded records display explicit `SIMULATED BENCHMARK` badges.
2. **Zero LLM Financial Math:** Large Language Models are restricted strictly to unstructured text classification (extracting engineering tags from factory narratives and research abstracts). Every Naira loss figure, energy intensity ratio, and payback calculation executes deterministically in Python/TypeScript.
3. **No Premature Hardware Dependency:** Day-1 diagnostics require zero physical IoT meters or SCADA integrations—factories run diagnostics using monthly diesel spend, grid power spend, output tonnage, and scrap percentages they already track.
4. **Zero Cloud Single-Point-of-Failure:** The entire application operates seamlessly in local offline fallback mode so live auditorium demonstrations never stall if cellular or venue Wi-Fi drops.

### 2.4 Success Metrics & KPIs

| Evaluation Horizon | Key Performance Indicator (KPI) | Target Threshold | Verification Method |
| :--- | :--- | :--- | :--- |
| **LRIDF 2026 Demo Day (Dec 8)** | Live end-to-end demonstrations delivered to MAN, LASUSTECH, LASRIC, or SAIL principals | $\ge 3$ senior principals | Direct booth/stage walkthrough logs |
| **LRIDF 2026 Demo Day (Dec 8)** | Real LRIDF exhibited projects onboarded via Live Fair Intake | 10 to 15 prototypes | Timestamped `LIVE_INTAKE` records in registry |
| **Post-Fair Days 1–14** | Formal follow-up scoping meetings booked with MAN PMU, LASUSTECH DRID, or SAIL | $\ge 2$ institutional meetings | Calendar confirmations & sent dossiers |
| **Days 15–90 (Commercial Pilot)** | Completed factory RECP pre-audits converted into signed 30-day shop-floor trials | $\ge 3$ active factory pilots | Executed 30-Day Pilot Scope of Work PDFs |

---

## 3. Stakeholder Ecosystem & User Personas

### Persona 1: Factory Operations & Energy Manager (Primary Commercial Offtaker)
* **Representative Context:** Operations Director, Plant Manager, or Chief Engineer at a 50–500 employee manufacturing firm in Ikorodu Industrial Estate, Ikeja (Oba Akran), or Agbara/Ogun State across Plastics & Packaging, Food & Agro-Processing, Metal & Fabrication, or Chemicals & Paints.
* **Operational Reality:** Spends ₦10M–₦26M monthly on captive diesel generation and grid power; suffers 6%–12% raw-material scrap from thermal drift or worn tooling; waits 8–14 weeks for FX-denominated imported spare parts.
* **Core Pain:** Distrusts unverified academic projects; lacks internal bandwidth for ISO 50001 audits; cannot justify capital expenditure without a sub-6-month payback model and strict confidentiality.
* **Job to Be Done:** Quantify exact annual Naira losses in under 3 minutes, identify a vetted local engineering retrofit, and initiate a low-risk 30-day shop-floor trial.

### Persona 2: University Principal Investigator / Prototype Team Lead (R&D Supply Side)
* **Representative Context:** LASUSTECH faculty researcher or final-year engineering/applied-science team exhibiting a Technology Readiness Level (TRL) 4–6 prototype at LRIDF 2026.
* **Operational Reality:** Subject to LASUSTECH's mandatory Research Ethics Committee clearance policy (instituted March 2026) and COREN engineering accreditation standards.
* **Core Pain:** Possesses a functional lab prototype but lacks industrial buyer access, techno-economic pricing models, and commercial pilot agreements needed to unlock LASRIC seed grants.
* **Job to Be Done:** Register prototype capabilities in plain industrial terms, match automatically to high-loss factory bottlenecks, and export a pre-validated LASRIC co-funding dossier.

### Persona 3: Institutional Gatekeeper & Grant/PMU Evaluator (Ecosystem Enabler)
* **Representative Context:** MAN GEF-UNIDO IEE & RECP Training Centre coordinator, LASUSTECH Directorate of Research, Innovation & Development (DRID) lead, LASRIC technical reviewer, or SAIL Innovation Lab programme manager.
* **Operational Reality:** Mandated to scale industrial energy audits across unaddressed MAN sectors, operationalise the Sept 2026 MAN–LASUSTECH MoU, or deploy seed grants / 6% concessional MSME loans to bankable projects.
* **Core Pain:** Lacks standardised baseline metrics comparing factory need against prototype readiness across institutions.
* **Job to Be Done:** Audit standardised RECP loss baselines, enforce ethics/TRL quality gates, and track pilot-to-commercialisation conversion.

---

## 4. Core User Journeys & End-to-End Workflows

### Journey A: Factory Bottleneck Intake -> RECP Diagnosis -> 30-Day Pilot Export (Under 3 Minutes)
1. **Scenario Selection or Live Input:** The user selects one of four pre-seeded MAN industrial zone benchmarks (e.g., *Ikorodu Polymer & Extrusion Works Ltd*) or enters live plant metrics (monthly diesel spend, monthly grid spend, monthly tonnage, scrap rate, and free-text shop-floor bottleneck narrative).
2. **Diagnostic Execution:** Clicking **"Run RECP Diagnostic & Match R&D"** triggers tag extraction on the bottleneck narrative and computes deterministic ISO 50001 / RECP energy intensity and scrap variance against sectoral baselines.
3. **Financial Leak Inspection:** The center workspace displays total annual recoverable loss (₦/yr), broken into Excess Energy Burn and Scrap Margin Loss, alongside specific ISO 50001 diagnostic flags.
4. **Payback-Ranked Offtake Review:** Eligible prototypes (Ethics Verified and $\text{TRL} \ge 4$) appear ranked by composite capability fit and payback speed, displaying projected annual savings and exact payback months.
5. **Dossier Generation & Print/PDF Export:** Selecting the top match populates the right-hand Offtake Contract & Grant Packet pane with a 50/50 LASRIC grant / factory co-pay split and net payback period. Clicking **"Export 30-Day Pilot SoW & LASRIC PDF"** opens a formatted A4 executive contract ready for physical signature or PDF saving.

### Journey B: Live Fair Exhibitor Prototype Onboarding (Auditorium Floor Workflow)
1. **Modal Trigger:** Clicking **"+ Onboard Fair Prototype"** in the top navigation bar opens the Live LRIDF 2026 Prototype Intake modal.
2. **Structured Entry:** An exhibitor enters their project title, LASUSTECH department, lead researcher, target industrial sector, TRL score (1–9), estimated pilot cost (₦), technical abstract, and Research Ethics Committee clearance status.
3. **Commercial Readiness Gate Check:** Upon submission, the system extracts domain capability tags, badges the record as `LIVE FAIR INTAKE`, and enforces the readiness gate (records with TRL below 4 or unchecked ethics clearance are stored as *Pre-Commercial* and excluded from immediate factory pilot matching).
4. **Live Re-Ranking:** If eligible, the newly onboarded prototype immediately re-ranks against the active factory bottleneck so the exhibitor and visiting manufacturers see live commercial matching on screen.

---

## 5. Detailed Functional Requirements & Acceptance Criteria

### Module 1: Factory Bottleneck & Utility Intake Console (`FR-1`)
* **`FR-1.1` Multi-Sector Industrial Intake Form:** Must capture `company_name`, `sector` (`Plastics & Packaging`, `Food & Agro-Processing`, `Metal & Fabrication`, `Chemicals & Paints`), `location`, `monthly_diesel_ngn`, `monthly_grid_ngn`, `monthly_output_tons`, `unit_value_ngn`, `scrap_rate_pct`, and `problem_narrative`.
* **`FR-1.2` One-Click Benchmark Presets:** Must provide 4 realistic Nigerian industrial zone presets covering Ikorodu and Ikeja manufacturing corridors for 30-second VIP demonstrations.
* **`FR-1.3` Hybrid Bottleneck Tag Extraction:** Must extract standardized engineering and process tags (`thermal`, `extruder`, `diesel`, `nozzle`, `dryer`, `moisture`, `compressor`, `leak`, `viscosity`, `counterfeit`, etc.) using an optional OpenAI-compatible LLM endpoint (2.5s timeout) with an immediate deterministic keyword-matching fallback.
* *Acceptance Criteria:* Editing any numeric field or preset updates the diagnostic and prototype rankings in under 500ms locally or under 2.5s over API.

### Module 2: Deterministic ISO 50001 / RECP Financial Diagnostic Engine (`FR-2`)
* **`FR-2.1` Pure-Arithmetic Loss Modeling:** Must calculate Annual Energy Spend, Specific Energy Cost per Ton, Excess Energy Loss against MAN sectoral baselines, Annual Scrap Margin Loss, and Total Recoverable Annual Loss using deterministic formulas (Section 6).
* **`FR-2.2` Automated ISO 50001 Diagnostic Flags:** Must generate plain-English operational alerts when captive diesel exceeds 66% of total energy spend, when specific energy cost exceeds the sector benchmark, or when scrap rate exceeds sectoral targets.
* *Acceptance Criteria:* Identical inputs always produce bit-for-bit identical Naira figures regardless of network or LLM availability.

### Module 3: Verified R&D Capability Registry & Commercial Readiness Gate (`FR-3`)
* **`FR-3.1` Structured Capability Schema:** Every prototype record must store `title`, `department`, `lead_researcher`, `trl_level` (1–9), `ethics_cleared` (boolean), `sectors`, `capability_tags`, `summary`, `energy_gain_ratio`, `scrap_reduction_ratio`, `pilot_cost_ngn`, and `data_source`.
* **`FR-3.2` Mandatory Commercial Readiness Gate:** Prototypes where `ethics_cleared == false` OR `trl_level < 4` must be blocked from factory pilot matching (demonstrated via a pre-seeded TRL 2 un-cleared concept in the registry).
* **`FR-3.3` Live Fair Exhibitor Intake:** Must allow real-time onboarding of LRIDF 2026 exhibits with automatic tag extraction and `LIVE_INTAKE` provenance tagging.
* *Acceptance Criteria:* Submitting an ethics-cleared TRL 5 prototype via the modal immediately inserts it at the top of the registry and updates factory match rankings.

### Module 4: Payback-Weighted Matchmaking Engine (`FR-4`)
* **`FR-4.1` Composite Fit Scoring (0–100 Scale):** Must score eligible prototypes using:
  * **Technical Capability Tag Overlap:** 50 points max.
  * **Industrial Sector Alignment:** 30 points for direct sector match; 10 points for cross-sector applicability.
  * **Payback Speed Efficiency:** 20 points max, inversely scaled by projected payback months.
* **`FR-4.2` Plain-English Match Rationale:** Must generate a transparent explanation citing matched bottleneck drivers, TRL level, ethics status, projected energy/scrap capture percentages, and payback months.
* *Acceptance Criteria:* Top 3 matches render sorted descending by `fit_score` with clear Naira pilot cost vs. annual savings comparisons.

### Module 5: One-Click 30-Day Pilot SoW & Co-Funding Dossier Generator (`FR-5`)
* **`FR-5.1` Co-Funding & Payback Structuring:** Must display the 30-Day Pilot Budget alongside a 50/50 LASRIC Grant / Factory Co-Pay scenario and resulting net factory payback months.
* **`FR-5.2` Printable A4 Executive Dossier (`@media print`):** Clicking **"Export 30-Day Pilot SoW & LASRIC PDF"** must render a clean, multi-section A4 contract sheet containing:
  * Header with LRIDF 2026 and MAN–LASUSTECH MoU governance metadata.
  * Explicit Data Provenance Notice (`SIMULATED_BENCHMARK` vs. `LIVE_INTAKE`).
  * Side-by-side Industrial Offtaker Profile and Matched R&D Solution Provider specs.
  * Week-by-week 30-Day Shop-Floor Validation Milestones (Week 1 Baseline & NDA; Week 2 Non-Disruptive Installation; Weeks 3–4 KPI Verification & Commercial/LASRIC Scale-Up Trigger).
  * Three formal signature blocks (Industrial Offtaker [MAN Member], LASUSTECH Research Team & DRID, and Offtake Commercial Desk).
* *Acceptance Criteria:* Print preview / PDF export hides all web navigation chrome and formats cleanly onto standard A4 pages with zero clipped tables.

### Module 6: Offline Resilience & Data Provenance Governance (`FR-6`)
* **`FR-6.1` Automatic Local Fallback:** Frontend must probe `GET /api/v1/presets` with an 1,800ms timeout and seamlessly execute local TypeScript diagnostic parity if the backend API is unreachable.
* **`FR-6.2` Visual Provenance Badges:** Every simulated factory preset and prototype card must display an amber `SIMULATED BENCHMARK` badge; live entries must display an emerald `LIVE FAIR INTAKE` badge.

---

## 6. Deterministic Financial & Matchmaking Specifications

### 6.1 Sectoral Reference Baselines (`SECTOR_BENCHMARKS`)

| Industrial Sector | Benchmark Energy Cost / Ton (₦) | Benchmark Scrap / Reject Rate (%) | Primary Unit Operations |
| :--- | :---: | :---: | :--- |
| **Plastics & Packaging** | ₦92,000 | 3.2% | Extrusion, blow moulding, thermal barrel heating, die tooling |
| **Food & Agro-Processing** | ₦68,000 | 4.0% | Flash drying, moisture control, milling, aseptic packaging |
| **Metal & Fabrication** | ₦115,000 | 2.8% | Pneumatic stamping, compressed air lines, CNC/alloy tooling |
| **Chemicals & Paints** | ₦79,000 | 2.5% | High-shear mixing, rheology/viscosity control, batch sealing |

### 6.2 Core Mathematical Equations

1. **Annual Energy Spend:**
   $$E_{\text{annual}} = (C_{\text{diesel}} + C_{\text{grid}}) \times 12$$

2. **Plant Specific Energy Cost per Ton:**
   $$I_{\text{plant}} = \frac{C_{\text{diesel}} + C_{\text{grid}}}{Q_{\text{tons}}}$$

3. **Excess Energy Burn Loss:**
   $$L_{\text{energy}} = \begin{cases} E_{\text{annual}} \times \left(\dfrac{I_{\text{plant}} - I_{\text{bench}}}{I_{\text{plant}}}\right) & \text{if } I_{\text{plant}} > I_{\text{bench}} \\ E_{\text{annual}} \times 0.08 & \text{if } I_{\text{plant}} \le I_{\text{bench}} \end{cases}$$

4. **Annual Scrap Margin Loss:**
   $$L_{\text{scrap}} = (Q_{\text{tons}} \times 12 \times V_{\text{unit}}) \times \frac{\max(0.5,\; R_{\text{plant}} - R_{\text{bench}})}{100}$$

5. **Total Recoverable Annual Loss:**
   $$L_{\text{total}} = L_{\text{energy}} + L_{\text{scrap}}$$

6. **Prototype Projected Annual Savings & Payback Period:**
   $$S_{\text{annual}} = (L_{\text{energy}} \times \eta_{\text{energy}}) + (L_{\text{scrap}} \times \eta_{\text{scrap}})$$
   $$P_{\text{months}} = \frac{C_{\text{pilot}}}{S_{\text{annual}} \div 12}$$

7. **Composite Fit Score (Bounded 0 to 98):**
   $$\text{Score}_{\text{fit}} = \min\left(98.0,\; S_{\text{tags}} + S_{\text{sector}} + \max(4.0,\; \min(20.0,\; 20.0 - 1.1 \cdot P_{\text{months}}))\right)$$

---

## 7. System Architecture, Data Model & API Contracts

### 7.1 High-Level Architecture
* **Frontend Client (`Next.js 15 App Router + TypeScript + Tailwind CSS`):** Renders the 3-column executive workspace, live intake modal, and `@media print` A4 contract layout. Maintains a local deterministic mirror (`offtakeEngine.ts`) for sub-millisecond offline execution.
* **Backend Service (`Python 3.12 + FastAPI + Pydantic v2 + uv`):** Exposes REST endpoints under `/api/v1`, executes deterministic RECP diagnostics, enforces the TRL/Ethics readiness gate, and optionally calls an OpenAI-compatible inference endpoint with a strict 2.5-second circuit breaker.
* **Persistence Layer (`PostgreSQL + pgvector` in production; in-memory/JSON store for 24-hour MVP):** Stores factory challenges, verified prototypes, and generated pilot match records.

### 7.2 REST API Contract (`FastAPI /api/v1`)

| Method & Endpoint | Purpose | Request Payload | Response Schema |
| :--- | :--- | :--- | :--- |
| `GET /api/v1/health` | Service & engine readiness check | None | `{"status": "ok", "service": "offtake-engine"}` |
| `GET /api/v1/presets` | Fetch benchmark factories & prototype registry | None | `{"factories": FactoryChallenge[], "prototypes": ResearchPrototype[]}` |
| `POST /api/v1/diagnose` | Run RECP financial audit & rank matching prototypes | `FactoryChallengeInput` | `AnalyzeResponse` (`challenge`, `diagnostic`, `matches[]`) |
| `POST /api/v1/prototypes` | Validate TRL/ethics gate & onboard live fair prototype | `PrototypeIntakeInput` | `ResearchPrototype` (tagged `LIVE_INTAKE`) |

---

## 8. UX / UI Design System & Information Architecture

### 8.1 Visual Direction & Accessibility
* **Design Philosophy:** High-contrast executive industrial SaaS—modeled after precision engineering instruments and institutional financial terminals rather than consumer social apps.
* **Color Tokens:**
  * Primary Canvas: `#FAFAFA` (`zinc-50`)
  * Card Surface: `#FFFFFF` (`white`) with `1px solid #E4E4E7` (`zinc-200`) hairline borders
  * Primary Ink & Action CTA: `#09090B` (`zinc-950`) — contrast ratio greater than 18:1
  * Financial Savings & Efficiency Accent: `#065F46` (`emerald-800`) — contrast ratio greater than 7.5:1 (WCAG AAA)
  * Simulated Provenance Badge: `#FEF3C7` background with `#92400E` text (`amber-50` / `amber-800`)
* **Typography:** `Inter` for clean geometric hierarchy paired with tabular monospace (`font-mono`) for all Naira amounts, percentages, TRL scores, and payback periods.

### 8.2 Workspace Layout
1. **Top Executive Bar:** Brand monogram (`OT`), title **Offtake**, governance pill (`MAN x LASUSTECH MoU Execution Engine`), live engine status indicator (`FASTAPI LIVE` vs. `LOCAL OFFLINE MODE`), and primary action button (`+ Onboard Fair Prototype`).
2. **Left Rail (4 Columns) — Factory Bottleneck Intake:** Preset selector, editable diesel/grid/output/scrap numeric fields, shop-floor narrative box, and emerald execution CTA.
3. **Center Stage (5 Columns) — RECP Diagnostic & Ranked Matches:** Top card displaying 3 hero KPI metrics and ISO 50001 flags; bottom card displaying top 3 ethics-cleared prototype matches with fit scores and payback timelines.
4. **Right Rail (3 Columns) — Offtake Contract & Grant Packet:** Selected deal summary, 50/50 LASRIC/Factory co-pay split, MoU NDA/IP clauses, and one-click A4 PDF export CTA.

---

## 9. Commercial Strategy, Pricing & Go-To-Market (GTM) Plan

### 9.1 Multi-Sided Revenue Model

| Revenue Stream | Target Customer / Payer | Pricing Structure | Value Justification |
| :--- | :--- | :--- | :--- |
| **1. Factory Diagnostic & Offtake SaaS** | Medium-to-large MAN member factories (50–500 staff) | **₦350,000 / year** per plant + **₦150,000** per scoped 30-day pilot | Identifying a 10% energy/scrap reduction on ₦15M/mo spend saves ₦18M+/yr (greater than 35x ROI). |
| **2. Institutional Hub License** | MAN GEF-UNIDO Training Centre, University TTOs, State Innovation Councils | **₦4,500,000 / year** per institutional hub | Enables rapid RECP pre-audits across unaddressed manufacturing sectors and automates MoU tracking. |
| **3. Pilot & Grant Facilitation Fee** | Funded LASRIC / UNIDO / Development Finance industrial pilots | **5% origination & technical packaging fee** on closed pilot budgets | Compresses months of grant/contract scoping into standardized, bankable dossiers. |

### 9.2 90-Day Go-To-Market Execution Funnel
1. **Stage 1 — LRIDF 2026 Floor Capture (8 December 2026):** Demonstrate the live prototype to MAN leadership, LASUSTECH VC/LASRIC Chair Prof. Odusanya, Fair Chair Prof. Elemo, and Senator Abiru's SAIL team; onboard 10–15 real LASUSTECH exhibits live on the floor.
2. **Stage 2 — Zero-Risk Diagnostic Clinic (Days 1–21):** Partner with MAN's Ikeja/Ikorodu Industrial Branch and GEF-UNIDO Training Centre to run 5 complimentary RECP + R&D matching diagnostics on real member plants.
3. **Stage 3 — First Three Paid 30-Day Shop-Floor Pilots (Days 22–90):** Convert the highest-ROI matches into signed 30-day pilot contracts co-funded 50/50 via LASRIC seed grants or SAIL 6% MSME expansion facilities.

---

## 10. Risk Register, Legal/IP Framework & Operational Safeguards

| Risk Category | Specific Failure Scenario | Severity | Built-In Product & Operational Safeguard |
| :--- | :--- | :---: | :--- |
| **Venue Connectivity** | Auditorium Wi-Fi or cellular data drops during VIP booth walkthrough. | High | Automatic 1.8s API timeout fallback to identical local TypeScript engine and browser-native `@media print` PDF export. |
| **Credibility & Overclaiming** | Stakeholders question whether benchmark numbers represent real customers. | High | Prominent `SIMULATED BENCHMARK` badges on all pre-seeded data plus live exhibitor intake so attendees test real projects on the spot. |
| **Manufacturer IP Fear** | Plant managers refuse to share utility bills or process bottlenecks due to trade-secret concerns. | Medium | Auto-generated Pilot Scope of Work embeds a mutual Non-Disclosure clause and clear background/foreground IP terms under the Sept 2026 MAN–LASUSTECH MoU. |
| **Unready Academic Projects** | Exhibiting an unvetted early concept damages industrial trust. | Medium | Commercial Readiness Gate strictly filters out projects lacking Research Ethics clearance or below TRL 4. |
| **LLM Latency / Hallucination** | External AI model invents unrealistic Naira savings or stalls response. | High | AI is sandboxed strictly to keyword tag extraction; 100% of Naira calculations run in deterministic formulas. |