"use client";

import Link from "next/link";
import { MaterialIcon } from "@/components/material-icon";
import { useTheme } from "@/components/theme-provider";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  formatNaira,
  formatNairaCompact,
  PRESET_FACTORIES,
  PRESET_PROTOTYPES,
  runLocalAnalyze,
} from "@/lib/offtakeEngine";
import { computeFundingBreakdown } from "@/store/useOfftakeStore";

const SAMPLE_FACTORY = PRESET_FACTORIES[0];
const SAMPLE_ANALYSIS = runLocalAnalyze(SAMPLE_FACTORY, PRESET_PROTOTYPES);
const SAMPLE_TOP_MATCH = SAMPLE_ANALYSIS.matches[0];
const SAMPLE_LASRIC = SAMPLE_TOP_MATCH
  ? computeFundingBreakdown(
      SAMPLE_TOP_MATCH.prototype.pilot_cost_ngn,
      SAMPLE_TOP_MATCH.projected_annual_savings_ngn,
      "LASRIC_50_50"
    )
  : null;

export default function LandingPage() {
  const { mode, setMode } = useTheme();

  const cycleTheme = () => {
    const order = ["system", "light", "dark"] as const;
    const next = order[(order.indexOf(mode) + 1) % order.length];
    setMode(next);
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Top Navigation */}
      <header className="mx-auto flex h-18 max-w-[1440px] items-center justify-between px-4 sm:px-8">
        <Link href="/" className="flex items-center gap-2.5">
          <div className="flex size-9 items-center justify-center rounded-[10px] bg-[#0a1a14] font-display text-sm font-bold text-[#7ee0b8] dark:bg-[#7ee0b8] dark:text-[#0a1a14]">
            OT
          </div>
          <span className="font-display text-xl font-semibold tracking-tight">
            offtake
          </span>
        </Link>

        <nav
          aria-label="Landing navigation"
          className="hidden items-center gap-8 font-mono text-xs md:flex"
        >
          <a href="#flow" className="hover:text-primary transition-colors">
            Flow
          </a>
          <a href="#bento" className="hover:text-primary transition-colors">
            Platform
          </a>
          <Link href="/app" className="hover:text-primary transition-colors">
            Pilot
          </Link>
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <Button
            variant="ghost"
            size="icon"
            onClick={cycleTheme}
            aria-label={`Switch theme (current: ${mode})`}
            className="min-h-[44px] min-w-[44px]"
          >
            <MaterialIcon
              name={
                mode === "dark"
                  ? "dark_mode"
                  : mode === "light"
                    ? "light_mode"
                    : "contrast"
              }
              size={18}
            />
          </Button>
          <Link
            href="/login"
            className="hidden font-mono text-xs font-medium hover:text-primary sm:inline-flex min-h-[44px] items-center px-2"
          >
            Sign in
          </Link>
          <Button
            render={<Link href="/app/plant" />}
            className="min-h-[44px] rounded-xl bg-[#0a1a14] px-4 font-mono text-xs font-semibold text-[#7ee0b8] hover:bg-[#143025] dark:bg-[#7ee0b8] dark:text-[#0a1a14]"
          >
            <span>Onboard a plant</span>
            <MaterialIcon name="arrow_right" size={16} />
          </Button>
        </div>
      </header>

      {/* Hero Section */}
      <section className="mx-3 overflow-hidden rounded-[28px] bg-mint-surface px-4 pt-12 pb-12 text-center sm:mx-6 sm:rounded-[36px] sm:px-8 sm:pt-20 sm:pb-16 relative">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(700px_420px_at_50%_78%,rgba(11,93,69,0.16),transparent_70%)]"
        />

        <div className="relative mx-auto max-w-5xl">
          <Badge
            variant="secondary"
            className="rounded-full bg-background/80 px-3.5 py-1.5 font-mono text-[11px] tracking-wider text-foreground"
          >
            MAN × LASUSTECH MoU · LRIDF 2026
          </Badge>

          <h1 className="anim-hero font-display mx-auto mt-6 max-w-4xl text-5xl leading-[0.94] font-semibold tracking-tight sm:text-7xl lg:text-[108px]">
            Research that{" "}
            <span className="font-serif-accent text-primary">signs</span>{" "}
            contracts
          </h1>

          <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            Turn Nigerian university prototypes into co-funded 30-day factory
            pilots. Measure the loss. Match the invention. Print the contract.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Button
              render={<Link href="/app/plant" />}
              className="min-h-[52px] rounded-2xl bg-primary px-7 text-sm font-semibold text-primary-foreground hover:bg-primary/90"
            >
              <span>Run a free diagnostic</span>
              <MaterialIcon name="arrow_forward" size={18} />
            </Button>
            <Button
              variant="outline"
              render={<a href="#flow" />}
              className="min-h-[52px] rounded-2xl bg-card px-7 text-sm font-semibold"
            >
              See how it works
            </Button>
          </div>

          {/* Illustrative Hero Diagram (Driven by deterministic engine, badged Simulated) */}
          <div className="relative mx-auto mt-12 max-w-4xl rounded-3xl border border-border bg-card/90 p-5 text-left shadow-lg backdrop-blur sm:p-8">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
              <span className="font-mono text-[11px] text-muted-foreground">
                ILLUSTRATIVE EXAMPLE · {SAMPLE_FACTORY.company_name}
              </span>
              <Badge
                variant="outline"
                className="border-warning-border bg-warning-surface font-mono text-[10px] font-semibold text-warning"
              >
                SIMULATED BENCHMARK
              </Badge>
            </div>

            <div className="grid grid-cols-1 items-center gap-4 md:grid-cols-12">
              <div className="space-y-3 md:col-span-4">
                <div className="anim-float-2 rounded-xl border border-border bg-background p-3 shadow-xs">
                  <div className="font-mono text-[10px] text-muted-foreground">
                    ▸ DIESEL SHARE
                  </div>
                  <div className="mt-1 font-mono text-sm font-bold tabular-nums">
                    {SAMPLE_ANALYSIS.diagnostic.diesel_share_pct.toFixed(1)}% ·
                    RISK &gt;66%
                  </div>
                </div>
                <div className="rounded-xl border border-warning-border bg-warning-surface p-3 text-warning">
                  <div className="font-mono text-[10px]">▸ THERMAL DRIFT</div>
                  <div className="mt-1 font-mono text-sm font-bold tabular-nums">
                    {SAMPLE_FACTORY.scrap_rate_pct.toFixed(1)}% SCRAP vs{" "}
                    {SAMPLE_ANALYSIS.diagnostic.benchmark_scrap_rate_pct.toFixed(
                      1
                    )}
                    %
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-center md:col-span-4">
                <svg
                  viewBox="0 0 320 140"
                  className="h-28 w-full max-w-[280px]"
                  aria-hidden="true"
                >
                  <rect
                    x="10"
                    y="45"
                    width="48"
                    height="50"
                    rx="10"
                    fill="#0a1a14"
                  />
                  <rect
                    x="18"
                    y="56"
                    width="22"
                    height="5"
                    rx="2.5"
                    fill="#7ee0b8"
                  />
                  <rect
                    x="66"
                    y="35"
                    width="188"
                    height="70"
                    rx="35"
                    fill="#ffffff"
                    stroke="#0a1a14"
                    strokeWidth="2"
                  />
                  <path
                    d="M95 35 C120 65, 120 75, 95 105 M145 35 C170 65, 170 75, 145 105 M195 35 C220 65, 220 75, 195 105"
                    fill="none"
                    stroke="#0b5d45"
                    strokeWidth="2"
                  />
                  <rect
                    x="262"
                    y="50"
                    width="46"
                    height="40"
                    rx="8"
                    fill="#e6f7ee"
                    stroke="#0b5d45"
                    strokeWidth="2"
                  />
                </svg>
              </div>

              <div className="space-y-3 md:col-span-4">
                <div className="anim-float-1 rounded-2xl border border-primary/25 bg-background p-4 shadow-md">
                  <div className="font-mono text-[10px] text-primary">
                    RECOVERABLE LOSS / YR
                  </div>
                  <div className="font-display mt-1 text-3xl font-bold text-primary tabular-nums">
                    {formatNairaCompact(
                      SAMPLE_ANALYSIS.diagnostic.total_recoverable_loss_ngn
                    )}
                  </div>
                </div>
                {SAMPLE_TOP_MATCH && (
                  <div className="rounded-xl bg-[#0a1a14] p-3.5 text-white">
                    <div className="font-mono text-[10px] text-[#7ee0b8]">
                      #1 MATCH · FIT {SAMPLE_TOP_MATCH.fit_score.toFixed(1)}/98
                    </div>
                    <div className="mt-1 truncate text-xs font-semibold">
                      {SAMPLE_TOP_MATCH.prototype.title}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Strip */}
      <section
        aria-label="Aligned institutions and standards"
        className="anim-reveal mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-6 py-10 font-mono text-xs tracking-wider text-muted-foreground"
      >
        <span>MAN</span>
        <span>LASUSTECH</span>
        <span>LASRIC</span>
        <span>SAIL MSME</span>
        <span>ISO 50001</span>
        <span>RECP</span>
      </section>

      {/* 4-Step Flow */}
      <section
        id="flow"
        className="anim-reveal mx-auto max-w-6xl px-4 py-16 sm:px-8 sm:py-24"
      >
        <div className="font-mono text-xs tracking-widest text-primary uppercase">
          The flow
        </div>
        <h2 className="font-display mt-3 max-w-3xl text-4xl leading-[0.98] font-semibold tracking-tight sm:text-6xl">
          From a plant&apos;s bottleneck to a{" "}
          <span className="font-serif-accent text-primary">signed</span> pilot
        </h2>

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-3">
            <Badge variant="secondary" className="rounded-full font-mono text-[11px]">
              01 INTAKE
            </Badge>
            <div className="rounded-2xl border border-border bg-card p-5 shadow-xs">
              <div className="font-mono text-[10px] text-muted-foreground">
                MONTHLY DIESEL (₦)
              </div>
              <div className="mt-1.5 rounded-lg border border-border px-3 py-2 font-mono text-sm tabular-nums">
                {formatNaira(SAMPLE_FACTORY.monthly_diesel_ngn)}
              </div>
              <div className="mt-3 font-mono text-[10px] text-muted-foreground">
                SCRAP RATE (%)
              </div>
              <div className="mt-1.5 rounded-lg border border-border px-3 py-2 font-mono text-sm tabular-nums">
                {SAMPLE_FACTORY.scrap_rate_pct.toFixed(1)}%
              </div>
            </div>
          </div>

          <div className="space-y-3">
            <Badge variant="secondary" className="rounded-full font-mono text-[11px]">
              02 DIAGNOSE
            </Badge>
            <div className="rounded-2xl border border-border bg-card p-5 shadow-xs">
              <div className="font-mono text-[10px] text-primary">
                RECOVERABLE / YR
              </div>
              <div className="font-display mt-1 text-3xl font-bold text-primary tabular-nums">
                {formatNairaCompact(
                  SAMPLE_ANALYSIS.diagnostic.total_recoverable_loss_ngn
                )}
              </div>
              <div className="mt-3 rounded-lg border border-destructive/30 bg-destructive/10 px-3 py-2 text-xs text-destructive">
                High diesel dependency
              </div>
              <div className="mt-2 rounded-lg border border-warning-border bg-warning-surface px-3 py-2 text-xs text-warning">
                Excess scrap rate
              </div>
            </div>
          </div>

          <div className="space-y-3">
            <Badge variant="secondary" className="rounded-full font-mono text-[11px]">
              03 MATCH
            </Badge>
            <div className="rounded-2xl border border-border bg-card p-5 shadow-xs">
              <div className="font-mono text-[10px] text-muted-foreground">
                TRL ≥ 4 · ETHICS CLEARED
              </div>
              <div className="mt-3 space-y-3 text-xs font-medium">
                {SAMPLE_ANALYSIS.matches.map((m) => (
                  <div key={m.prototype.id}>
                    <div className="truncate">{m.prototype.title}</div>
                    <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-muted">
                      <div
                        className="h-full rounded-full bg-primary"
                        style={{ width: `${m.fit_score}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="space-y-3">
            <Badge className="rounded-full bg-primary font-mono text-[11px] text-primary-foreground">
              04 CONTRACT
            </Badge>
            <div className="rounded-2xl border border-primary bg-primary p-5 text-primary-foreground shadow-xs">
              <div className="font-mono text-[10px] opacity-85">
                30-DAY PILOT · LASRIC 50/50
              </div>
              <div className="font-display mt-2 text-3xl font-bold tabular-nums">
                {SAMPLE_LASRIC
                  ? formatNairaCompact(SAMPLE_LASRIC.factoryCopay)
                  : "—"}
              </div>
              <div className="text-xs opacity-90">net factory co-pay</div>
              <div className="mt-6 font-mono text-[11px] opacity-95">
                ▸ NDA · IP · MILESTONES
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Bento Platform Grid */}
      <section
        id="bento"
        className="anim-reveal mx-auto max-w-6xl px-4 pb-20 sm:px-8"
      >
        <div className="grid grid-cols-1 overflow-hidden rounded-3xl border border-border bg-card md:grid-cols-2">
          <div className="grid grid-cols-1 gap-6 border-b border-border p-8 md:col-span-2 md:grid-cols-2 md:p-10">
            <div>
              <h3 className="font-display text-2xl font-semibold sm:text-3xl">
                Every Naira, calculated
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                A deterministic ISO 50001 / RECP engine does all the arithmetic.
                No language model ever touches a number.
              </p>
              <div className="mt-4 font-mono text-xs text-primary">
                {SAMPLE_ANALYSIS.challenge.extracted_tags
                  .map((t) => `#${t}`)
                  .join(" ")}
              </div>
            </div>

            <div className="space-y-2.5">
              {SAMPLE_ANALYSIS.diagnostic.flags.map((flag) => (
                <div
                  key={flag.code}
                  className={
                    flag.severity === "CRITICAL"
                      ? "rounded-xl border border-destructive/30 bg-destructive/10 p-3 text-xs text-destructive"
                      : "rounded-xl border border-warning-border bg-warning-surface p-3 text-xs text-warning"
                  }
                >
                  <div className="font-mono text-[10px] font-bold">
                    {flag.code.replaceAll("_", " ")}
                  </div>
                  <div className="mt-0.5">{flag.message}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="border-b border-border p-8 md:border-r md:p-10">
            <h3 className="font-display text-2xl font-semibold sm:text-3xl">
              Ranked by payback
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              Prototypes at TRL 4 or above and ethics-cleared, ranked on fit and
              speed to payback.
            </p>
            {SAMPLE_TOP_MATCH && (
              <div className="mt-5 flex items-center justify-between gap-3 rounded-xl border border-border bg-background p-3.5">
                <div className="min-w-0">
                  <div className="truncate text-xs font-semibold">
                    {SAMPLE_TOP_MATCH.prototype.title}
                  </div>
                  <div className="text-[11px] text-muted-foreground">
                    LASUSTECH · TRL {SAMPLE_TOP_MATCH.prototype.trl_level}
                  </div>
                </div>
                <span className="shrink-0 font-mono text-sm font-bold text-primary tabular-nums">
                  {SAMPLE_TOP_MATCH.payback_months.toFixed(1)} mo
                </span>
              </div>
            )}
          </div>

          <div className="border-b border-border p-8 md:p-10">
            <h3 className="font-display text-2xl font-semibold sm:text-3xl">
              Funding, structured
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              50/50 LASRIC grant or 6% SAIL MSME credit, scheduled before anyone
              signs.
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              <Badge className="bg-[#0a1a14] font-mono text-[11px] text-[#7ee0b8]">
                LASRIC 50/50
              </Badge>
              <Badge variant="secondary" className="font-mono text-[11px]">
                SAIL 6%
              </Badge>
              <Badge variant="secondary" className="font-mono text-[11px]">
                DIRECT
              </Badge>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 bg-mint-surface p-8 md:col-span-2 md:grid-cols-2 md:p-10">
            <div>
              <h3 className="font-display text-2xl font-semibold sm:text-3xl">
                The contract, ready to print
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                A print-ready A4 scope of work with weekly milestones and mutual
                NDA and IP protection. Works online or fully offline.
              </p>
            </div>
            <div className="space-y-2.5 font-mono text-xs">
              <div className="rounded-xl border border-border bg-card p-3">
                WEEK 1 · Baseline and mutual NDA
              </div>
              <div className="rounded-xl border border-border bg-card p-3">
                WEEK 2 · Non-disruptive install
              </div>
              <div className="rounded-xl border border-border bg-card p-3">
                WEEKS 3–4 · KPI audit and scale-up
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="anim-reveal mx-3 rounded-[28px] bg-[#0a1a14] px-6 py-20 text-center text-white sm:mx-6 sm:rounded-[36px] sm:py-28">
        <h2 className="font-display mx-auto max-w-3xl text-4xl leading-[0.95] font-semibold sm:text-7xl">
          Put a prototype on your{" "}
          <span className="font-serif-accent text-[#7ee0b8]">factory</span>{" "}
          floor
        </h2>
        <Button
          render={<Link href="/app/plant" />}
          className="mt-8 min-h-[52px] rounded-2xl bg-[#7ee0b8] px-8 text-sm font-semibold text-[#0a1a14] hover:bg-[#95e7c6]"
        >
          <span>Onboard your plant</span>
          <MaterialIcon name="arrow_forward" size={18} />
        </Button>
      </section>

      {/* Footer */}
      <footer className="anim-reveal mx-3 my-6 overflow-hidden rounded-[28px] bg-[#0a1a14] px-6 pt-14 text-white sm:mx-6 sm:rounded-[36px] sm:px-14">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-5">
          <div className="lg:col-span-1">
            <div className="font-display text-2xl font-bold">offtake</div>
            <p className="mt-3 text-xs leading-relaxed text-zinc-400">
              Turning Nigerian research into industrial contracts.
            </p>
          </div>

          <div>
            <div className="font-mono text-[11px] tracking-widest text-[#7ee0b8]">
              PRODUCT
            </div>
            <ul className="mt-3 space-y-2.5 text-xs text-zinc-400">
              <li>
                <a href="#flow" className="hover:text-[#7ee0b8]">
                  How it works
                </a>
              </li>
              <li>
                <a href="#bento" className="hover:text-[#7ee0b8]">
                  Platform
                </a>
              </li>
              <li>
                <Link href="/app" className="hover:text-[#7ee0b8]">
                  Dashboard
                </Link>
              </li>
              <li>
                <Link href="/login" className="hover:text-[#7ee0b8]">
                  Sign in
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <div className="font-mono text-[11px] tracking-widest text-[#7ee0b8]">
              PROGRAMME
            </div>
            <ul className="mt-3 space-y-2.5 text-xs text-zinc-400">
              <li>MAN × LASUSTECH MoU (Sept 2026)</li>
              <li>LRIDF 2026 Showcase</li>
              <li>LASRIC Seed Fund</li>
              <li>SAIL 6% MSME Facility</li>
            </ul>
          </div>

          <div>
            <div className="font-mono text-[11px] tracking-widest text-[#7ee0b8]">
              RESOURCES
            </div>
            <ul className="mt-3 space-y-2.5 text-xs text-zinc-400">
              <li>
                <Link href="/app/help" className="hover:text-[#7ee0b8]">
                  Help in plain words
                </Link>
              </li>
              <li>
                <Link href="/app/registry" className="hover:text-[#7ee0b8]">
                  Prototype registry
                </Link>
              </li>
              <li>
                <Link href="/app/contract" className="hover:text-[#7ee0b8]">
                  Pilot contract
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <div className="font-mono text-[11px] tracking-widest text-[#7ee0b8]">
              LOCATION
            </div>
            <ul className="mt-3 space-y-2.5 text-xs text-zinc-400">
              <li>Ikorodu &amp; Ikeja Industrial Zones</li>
              <li>Lagos, Nigeria</li>
              <li>MAN–LASUSTECH MoU Desk</li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6 font-mono text-[11px] text-zinc-400">
          <span>
            © 2026 Offtake. Illustrative landing figures are simulated MAN
            benchmarks.
          </span>
          <span>ISO 50001 / RECP Deterministic Engine</span>
        </div>

        <div
          aria-hidden="true"
          className="font-display mt-6 h-24 overflow-hidden text-center text-[96px] leading-[0.8] font-bold text-[#12241c] select-none sm:h-40 sm:text-[180px] lg:h-52 lg:text-[260px]"
        >
          offtake
        </div>
      </footer>
    </div>
  );
}
