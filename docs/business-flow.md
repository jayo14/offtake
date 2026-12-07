# Business Flows & System Architecture

This document maps **Offtake's** end-to-end commercial workflow—from raw factory utility numbers and campus prototypes to signed, co-funded 30-day industrial pilot contracts.

---

## 1. Macro Ecosystem Value Flow

Offtake acts as the commercial transaction layer bridging three previously disconnected Nigerian institutions: **MAN member factories**, **LASUSTECH R&D labs**, and **Innovation Capital Pools (LASRIC / SAIL / UNIDO)**.

```mermaid
flowchart LR
    F["Factory Bottleneck\n(Diesel, Grid, Output, Scrap)"] --> D["ISO 50001 / RECP\nDeterministic Engine"]
    P["LASUSTECH Prototype\n(TRL, Ethics, Cost, Ratios)"] --> G{"Commercial Readiness Gate\nTRL >= 4 AND Ethics Cleared?"}

    G -- "No (Pre-Commercial)" --> Hold["Stored in Registry\nExcluded from Matching"]
    G -- "Yes (Market-Ready)" --> M["Payback-Weighted\nMatchmaking Engine"]
    D --> M

    M --> Top3["Top 3 Ranked Matches\n(Fit Score 0-98 + Payback Months)"]
    Top3 --> Dossier["30-Day Pilot SoW & Co-Funding Packet\n(50/50 LASRIC Grant or 6% SAIL Loan)"]
    Dossier --> Pilot["Signed 30-Day Shop-Floor Pilot\n(Week 1 NDA -> Week 2 Install -> Wks 3-4 KPI)"]
```

---

## 2. Diagnostic, Tag Extraction & Offline Resilience Flow

To guarantee sub-second responsiveness and zero venue-Wi-Fi failure during live demonstrations, the frontend and backend execute a strict circuit-breaker and parity architecture.

```mermaid
sequenceDiagram
    actor User as Factory Manager / Demo Lead
    participant UI as Next.js Workspace
    participant Local as offtakeEngine.ts (Local Mirror)
    participant API as FastAPI (/api/v1)
    participant LLM as OpenAI-Compatible Tag Extractor

    User->>UI: Select Preset or Edit Utility/Scrap Inputs + Narrative
    User->>UI: Click "Run RECP Diagnostic & Match R&D"
    UI->>API: POST /api/v1/diagnose (1,800ms timeout)

    alt Backend Reachable
        API->>LLM: Extract engineering tags (2,500ms timeout)
        alt LLM Responds in Time
            LLM-->>API: Standardized tags (e.g. thermal, extruder)
        else LLM Timeout / Unavailable
            API->>API: Deterministic keyword-matching fallback
        end
        API->>API: Run pure-arithmetic ISO 50001 RECP formulas
        API->>API: Filter prototypes (TRL >= 4 AND ethics_cleared)
        API->>API: Score & rank matches by fit_score
        API-->>UI: AnalyzeResponse (FASTAPI LIVE)
    else Backend Unreachable / >1,800ms
        UI->>Local: Execute deterministic TypeScript parity engine
        Local->>Local: Keyword tag extraction + RECP math + ranking
        Local-->>UI: AnalyzeResponse (LOCAL OFFLINE MODE)
    end

    UI-->>User: Render Annual Naira Loss, ISO Flags & Top 3 Matches
```

### Non-Negotiable Integrity Rules
1. **Zero LLM Math:** The LLM only extracts normalized engineering tags (`thermal`, `extruder`, `diesel`, `nozzle`, `dryer`, `moisture`, `compressor`, `leak`, `viscosity`, `counterfeit`). Every Naira figure is computed deterministically.
2. **Bit-for-Bit Parity:** `offtakeEngine.ts` mirrors the Python FastAPI arithmetic so offline and online modes produce identical financial outputs.
3. **Provenance Transparency:** Pre-seeded presets and prototypes display `SIMULATED BENCHMARK` (amber badge); newly onboarded fair exhibits display `LIVE FAIR INTAKE` (emerald badge).

---

## 3. Deterministic ISO 50001 / RECP & Matchmaking Logic

### Step 1: Financial Leak Quantification
Given monthly diesel spend ($C_{\text{diesel}}$), monthly grid spend ($C_{\text{grid}}$), monthly output tonnage ($Q_{\text{tons}}$), unit value ($V_{\text{unit}}$), and plant scrap rate ($R_{\text{plant}}$):

1. **Annual Energy Spend:** $E_{\text{annual}} = (C_{\text{diesel}} + C_{\text{grid}}) \times 12$
2. **Specific Energy Cost / Ton:** $I_{\text{plant}} = (C_{\text{diesel}} + C_{\text{grid}}) / Q_{\text{tons}}$
3. **Excess Energy Burn Loss ($L_{\text{energy}}$):**
   - If $I_{\text{plant}} > I_{\text{bench}}$: $E_{\text{annual}} \times \frac{I_{\text{plant}} - I_{\text{bench}}}{I_{\text{plant}}}$
   - Else: $E_{\text{annual}} \times 0.08$ (baseline efficiency headroom)
4. **Annual Scrap Margin Loss ($L_{\text{scrap}}$):** $(Q_{\text{tons}} \times 12 \times V_{\text{unit}}) \times \frac{\max(0.5,\; R_{\text{plant}} - R_{\text{bench}})}{100}$
5. **Total Recoverable Annual Loss:** $L_{\text{total}} = L_{\text{energy}} + L_{\text{scrap}}$

### Step 2: Automated ISO 50001 Diagnostic Flags
- **High Diesel Dependency:** Triggered when $C_{\text{diesel}} / (C_{\text{diesel}} + C_{\text{grid}}) > 66\%$.
- **Excess Energy Intensity:** Triggered when $I_{\text{plant}} > I_{\text{bench}}$ for the selected sector.
- **Excess Scrap Rate:** Triggered when $R_{\text{plant}} > R_{\text{bench}}$ for the selected sector.

### Step 3: Commercial Readiness Gate & Fit Scoring
Only prototypes where `ethics_cleared == true` **and** `trl_level >= 4` enter matchmaking:
- **Projected Annual Savings:** $S_{\text{annual}} = (L_{\text{energy}} \times \eta_{\text{energy}}) + (L_{\text{scrap}} \times \eta_{\text{scrap}})$
- **Payback Period (Months):** $P_{\text{months}} = C_{\text{pilot}} / (S_{\text{annual}} \div 12)$
- **Composite Fit Score (0–98):**
  $$\text{Score}_{\text{fit}} = \min\left(98.0,\; S_{\text{tags}} (\le 50) + S_{\text{sector}} (30 \text{ or } 10) + \max(4.0,\; \min(20.0,\; 20.0 - 1.1 \cdot P_{\text{months}}))\right)$$

---

## 4. 30-Day Pilot Contracting & Co-Funding Flow

When a user selects a matched prototype, the Right Rail populates the **Offtake Contract & Grant Packet**:

1. **Co-Funding Structuring:** Splits `pilot_cost_ngn` into a **50/50 LASRIC Grant / Factory Co-Pay** (or models 6% SAIL MSME concessional credit) and recalculates net factory payback months.
2. **A4 Executive Dossier Export (`@media print`):** Clicking **"Export 30-Day Pilot SoW & LASRIC PDF"** hides web chrome and renders a print-ready A4 contract with:
   - LRIDF 2026 & Sept 2026 MAN–LASUSTECH MoU governance header
   - Data provenance notice (`SIMULATED_BENCHMARK` vs. `LIVE_INTAKE`)
   - Side-by-side Offtaker & R&D Provider specifications
   - Mutual NDA & background/foreground IP protection clauses
   - 4-Week Shop-Floor Validation Milestones:
     - **Week 1:** Baseline verification & mutual NDA execution
     - **Week 2:** Non-disruptive prototype installation
     - **Weeks 3–4:** KPI verification & commercial / LASRIC scale-up trigger
   - Three signature blocks: Industrial Offtaker (MAN Member), LASUSTECH Research Team & DRID, and Offtake Commercial Desk.

---

## 5. Pilot Lifecycle & Commercialization Funnel

```mermaid
stateDiagram-v2
    [*] --> DiagnosticRun: Factory submits utility/scrap data
    DiagnosticRun --> Matched: Eligible prototypes ranked (TRL >= 4 & Ethics)
    Matched --> DossierDrafted: User selects top match in Right Rail
    DossierDrafted --> ExportedPDF: Export 30-Day Pilot SoW & LASRIC PDF
    ExportedPDF --> NDASigned: Week 1 - Factory & LASUSTECH DRID sign
    NDASigned --> ActivePilot: Week 2 - Non-disruptive shop-floor install
    ActivePilot --> KPIVerified: Weeks 3-4 - Energy/scrap savings measured
    KPIVerified --> CommercialScaleUp: Payback confirmed -> Full contract / LASRIC scale-up
```

### Revenue & GTM Alignment (90-Day Rollout)
1. **Stage 1 — LRIDF 2026 Floor Capture (8 Dec 2026):** Live demos to MAN, LASUSTECH, LASRIC, and SAIL principals; onboard 10–15 real exhibits via Live Fair Intake.
2. **Stage 2 — Zero-Risk Diagnostic Clinic (Days 1–21):** Run 5 complimentary RECP + R&D diagnostics on Ikeja/Ikorodu MAN member plants via the GEF-UNIDO Training Centre.
3. **Stage 3 — Paid 30-Day Shop-Floor Pilots (Days 22–90):** Convert top-ROI matches into signed 30-day pilots backed by **₦350k/yr** plant SaaS + **₦150k** pilot scoping, **₦4.5M/yr** institutional hub licenses, and **5%** grant/pilot facilitation fees.
