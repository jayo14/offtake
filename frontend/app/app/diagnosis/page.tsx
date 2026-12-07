"use client";

import Link from "next/link";
import { MaterialIcon } from "@/components/material-icon";
import { FindingCard } from "@/components/shared/finding-card";
import { KpiCard } from "@/components/shared/kpi-card";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { formatNaira, formatNairaCompact } from "@/lib/offtakeEngine";
import { useOfftakeStore } from "@/store/useOfftakeStore";

export default function DiagnosisPage() {
  const hasRunDiagnostic = useOfftakeStore((s) => s.hasRunDiagnostic);
  const activeChallenge = useOfftakeStore((s) => s.activeChallenge);
  const diagnostic = useOfftakeStore((s) => s.diagnostic);
  const dirtyFields = useOfftakeStore((s) => s.dirtyFields);

  if (!hasRunDiagnostic) {
    return (
      <Card className="border-border bg-card shadow-xs">
        <CardHeader>
          <CardTitle className="font-display text-xl">
            No diagnostic run yet
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <p className="text-sm text-muted-foreground">
            Enter your plant&apos;s monthly utility and scrap numbers first to see your
            annual recoverable Naira losses and ISO 50001 findings.
          </p>
          <Button
            render={<Link href="/app/plant" />}
            className="min-h-[44px] bg-primary text-primary-foreground"
          >
            <MaterialIcon name="factory" size={18} />
            Go to Your Plant
          </Button>
        </CardContent>
      </Card>
    );
  }

  const isSimulated = activeChallenge.data_source === "SIMULATED_BENCHMARK";

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <div className="font-mono text-xs tracking-wider text-primary uppercase">
            Step 2 · What You&apos;re Losing
          </div>
          <h1 className="font-display mt-1 text-2xl font-semibold tracking-tight sm:text-3xl">
            Where {activeChallenge.company_name} is{" "}
            <span className="font-serif-accent text-primary">leaking</span> margin
          </h1>
          <p className="mt-1 text-xs text-muted-foreground">
            {activeChallenge.sector} · {activeChallenge.location}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Badge
            variant="outline"
            className={
              isSimulated
                ? "border-warning-border bg-warning-surface font-mono text-[10px] font-semibold text-warning"
                : "border-primary/30 bg-mint-surface font-mono text-[10px] font-semibold text-primary"
            }
          >
            {isSimulated ? "SIMULATED BENCHMARK" : "LIVE PLANT AUDIT"}
          </Badge>
          <Badge variant="outline" className="font-mono text-[10px]">
            {diagnostic.engine_mode === "FASTAPI_LIVE" ? "FASTAPI LIVE" : "LOCAL OFFLINE"}
          </Badge>
        </div>
      </div>

      {dirtyFields.length > 0 && (
        <Alert className="border-warning-border bg-warning-surface">
          <MaterialIcon name="info" size={18} className="text-warning" />
          <div className="flex w-full flex-wrap items-center justify-between gap-2">
            <div>
              <AlertTitle className="text-xs font-semibold">
                Plant inputs were edited
              </AlertTitle>
              <AlertDescription className="text-xs">
                These figures reflect your previous calculation. Return to Your Plant to recalculate.
              </AlertDescription>
            </div>
            <Button
              variant="outline"
              size="sm"
              render={<Link href="/app/plant" />}
              className="min-h-[36px] text-xs"
            >
              Review edits
            </Button>
          </div>
        </Alert>
      )}

      {/* 3 Hero KPI Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <KpiCard
          label="Total recoverable / yr"
          value={formatNairaCompact(diagnostic.total_recoverable_loss_ngn)}
          caption={`${formatNaira(diagnostic.total_recoverable_loss_ngn)} lost every year to excess energy and scrap.`}
          icon="savings"
          highlight
        />
        <KpiCard
          label="Excess energy burn"
          value={formatNairaCompact(diagnostic.excess_energy_loss_ngn)}
          caption={`You spend ${formatNaira(diagnostic.plant_energy_cost_per_ton_ngn)}/ton vs ${formatNaira(diagnostic.benchmark_energy_cost_per_ton_ngn)}/ton sector benchmark.`}
          icon="bolt"
        />
        <KpiCard
          label="Annual scrap loss"
          value={formatNairaCompact(diagnostic.annual_scrap_loss_ngn)}
          caption={`Your ${activeChallenge.scrap_rate_pct.toFixed(1)}% scrap rate vs ${diagnostic.benchmark_scrap_rate_pct.toFixed(1)}% sector target.`}
          icon="recycling"
        />
      </div>

      {/* Extracted Engineering Drivers */}
      <div className="flex flex-wrap items-center gap-2 rounded-xl border border-border bg-card px-4 py-3">
        <span className="font-mono text-[11px] font-medium text-muted-foreground">
          DETECTED DRIVERS:
        </span>
        {activeChallenge.extracted_tags.map((tag) => (
          <Badge key={tag} variant="secondary" className="font-mono text-xs">
            #{tag}
          </Badge>
        ))}
        <span className="ml-auto font-mono text-[10px] text-muted-foreground">
          {activeChallenge.tag_extraction_source === "LLM"
            ? "Hybrid LLM"
            : "Deterministic keywords"}
        </span>
      </div>

      {/* ISO 50001 Findings */}
      <div className="space-y-3">
        <h2 className="font-display text-lg font-semibold">
          ISO 50001 Diagnostic Findings ({diagnostic.flags.length})
        </h2>
        {diagnostic.flags.length === 0 ? (
          <Alert className="border-primary/30 bg-mint-surface">
            <MaterialIcon name="check_circle" size={18} className="text-primary" />
            <AlertTitle className="text-xs font-semibold">
              No critical threshold breaches
            </AlertTitle>
            <AlertDescription className="text-xs">
              Your plant operates within sectoral energy and scrap limits, with 8% baseline efficiency headroom modeled.
            </AlertDescription>
          </Alert>
        ) : (
          <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
            {diagnostic.flags.map((flag) => (
              <FindingCard
                key={flag.code}
                flag={flag}
                diagnostic={diagnostic}
                scrapRatePct={activeChallenge.scrap_rate_pct}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
