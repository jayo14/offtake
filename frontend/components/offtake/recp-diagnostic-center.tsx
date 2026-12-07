"use client";

import { MaterialIcon } from "@/components/material-icon";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { formatNaira, formatNairaCompact } from "@/lib/offtakeEngine";
import { cn } from "@/lib/utils";
import { useOfftakeStore } from "@/store/useOfftakeStore";
import type { DiagnosticFlag } from "@/types/offtake";

function getFlagIcon(code: DiagnosticFlag["code"]): string {
  switch (code) {
    case "HIGH_DIESEL_DEPENDENCY":
      return "local_gas_station";
    case "EXCESS_ENERGY_INTENSITY":
      return "bolt";
    case "EXCESS_SCRAP_RATE":
      return "recycling";
  }
}

export function RecpDiagnosticCenter() {
  const activeChallenge = useOfftakeStore((s) => s.activeChallenge);
  const diagnostic = useOfftakeStore((s) => s.diagnostic);
  const matches = useOfftakeStore((s) => s.matches);
  const prototypes = useOfftakeStore((s) => s.prototypes);
  const selectedMatchId = useOfftakeStore((s) => s.selectedMatchId);
  const selectMatch = useOfftakeStore((s) => s.selectMatch);

  const preCommercialPrototypes = prototypes.filter(
    (p) => !p.ethics_cleared || p.trl_level < 4
  );

  return (
    <div className="space-y-4">
      {/* Top Card: Deterministic ISO 50001 / RECP Diagnostic */}
      <Card className="border-border bg-card shadow-xs">
        <CardHeader className="pb-3">
          <div className="flex flex-wrap items-start justify-between gap-2">
            <div>
              <CardTitle className="flex items-center gap-1.5 text-sm font-semibold">
                <MaterialIcon name="monitoring" size={18} className="text-emerald-800" />
                ISO 50001 / RECP Financial Leak Diagnostic
              </CardTitle>
              <CardDescription className="mt-0.5 text-xs">
                {activeChallenge.company_name} · {activeChallenge.location}
              </CardDescription>
            </div>

            <div className="flex items-center gap-1.5">
              <Badge
                variant="outline"
                className="font-mono text-[10px] text-muted-foreground"
              >
                {activeChallenge.tag_extraction_source === "LLM"
                  ? "HYBRID LLM TAGS"
                  : "DETERMINISTIC TAGS"}
              </Badge>
            </div>
          </div>
        </CardHeader>

        <CardContent className="space-y-4">
          {/* 3 Hero KPI Cards */}
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            <div className="rounded-lg border border-emerald-200 bg-emerald-50/60 p-3">
              <div className="flex items-center justify-between text-[11px] font-medium text-emerald-900">
                <span>Recoverable Loss / Yr</span>
                <MaterialIcon name="savings" size={16} className="text-emerald-800" />
              </div>
              <div className="mt-1 font-mono text-xl font-bold tracking-tight text-emerald-900 tabular-nums">
                {formatNairaCompact(diagnostic.total_recoverable_loss_ngn)}
              </div>
              <div className="mt-0.5 font-mono text-[11px] text-emerald-800/80 tabular-nums">
                {formatNaira(diagnostic.total_recoverable_loss_ngn)}/yr
              </div>
            </div>

            <div className="rounded-lg border border-border bg-muted/30 p-3">
              <div className="flex items-center justify-between text-[11px] font-medium text-muted-foreground">
                <span>Excess Energy Burn</span>
                <MaterialIcon name="electric_bolt" size={16} className="text-zinc-700" />
              </div>
              <div className="mt-1 font-mono text-xl font-bold tracking-tight text-foreground tabular-nums">
                {formatNairaCompact(diagnostic.excess_energy_loss_ngn)}
              </div>
              <div className="mt-0.5 font-mono text-[11px] text-muted-foreground tabular-nums">
                {formatNaira(diagnostic.plant_energy_cost_per_ton_ngn)}/t vs{" "}
                {formatNairaCompact(diagnostic.benchmark_energy_cost_per_ton_ngn)}/t
              </div>
            </div>

            <div className="rounded-lg border border-border bg-muted/30 p-3">
              <div className="flex items-center justify-between text-[11px] font-medium text-muted-foreground">
                <span>Scrap Margin Loss</span>
                <MaterialIcon name="delete_sweep" size={16} className="text-zinc-700" />
              </div>
              <div className="mt-1 font-mono text-xl font-bold tracking-tight text-foreground tabular-nums">
                {formatNairaCompact(diagnostic.annual_scrap_loss_ngn)}
              </div>
              <div className="mt-0.5 font-mono text-[11px] text-muted-foreground tabular-nums">
                {activeChallenge.scrap_rate_pct.toFixed(1)}% vs{" "}
                {diagnostic.benchmark_scrap_rate_pct.toFixed(1)}% target
              </div>
            </div>
          </div>

          {/* Extracted Tags */}
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="mr-1 text-[11px] font-medium text-muted-foreground">
              Extracted Drivers:
            </span>
            {activeChallenge.extracted_tags.map((tag) => (
              <Badge
                key={tag}
                variant="secondary"
                className="font-mono text-[11px] font-normal"
              >
                #{tag}
              </Badge>
            ))}
          </div>

          {/* Automated ISO 50001 Flags */}
          {diagnostic.flags.length > 0 && (
            <div className="space-y-2">
              {diagnostic.flags.map((flag) => {
                const isCritical = flag.severity === "CRITICAL";
                return (
                  <Alert
                    key={flag.code}
                    variant={isCritical ? "destructive" : "default"}
                    className={
                      isCritical
                        ? "border-red-200 bg-red-50/70 py-2.5 text-red-950"
                        : "border-amber-200 bg-amber-50/70 py-2.5 text-amber-950"
                    }
                  >
                    <MaterialIcon
                      name={getFlagIcon(flag.code)}
                      size={18}
                      className={isCritical ? "text-red-700" : "text-amber-700"}
                    />
                    <AlertTitle className="text-xs font-semibold tracking-tight">
                      {flag.code.replaceAll("_", " ")}
                    </AlertTitle>
                    <AlertDescription className="text-xs opacity-90">
                      {flag.message}
                    </AlertDescription>
                  </Alert>
                );
              })}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Bottom Card: Ranked Matches & Full Registry */}
      <Card className="border-border bg-card shadow-xs">
        <Tabs defaultValue="matches" className="w-full">
          <CardHeader className="pb-2">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <CardTitle className="flex items-center gap-1.5 text-sm font-semibold">
                  <MaterialIcon name="hub" size={18} className="text-zinc-800" />
                  Payback-Ranked LASUSTECH R&amp;D Matches
                </CardTitle>
                <CardDescription className="mt-0.5 text-xs">
                  Filtered by Commercial Readiness Gate (TRL ≥ 4 &amp; Ethics Cleared)
                </CardDescription>
              </div>

              <TabsList className="h-8">
                <TabsTrigger value="matches" className="px-2.5 text-xs">
                  Top {matches.length} Matches
                </TabsTrigger>
                <TabsTrigger value="registry" className="px-2.5 text-xs">
                  All Registry ({prototypes.length})
                </TabsTrigger>
              </TabsList>
            </div>
          </CardHeader>

          <CardContent className="pt-2">
            <TabsContent value="matches" className="mt-0 space-y-3">
              {matches.length === 0 ? (
                <Alert>
                  <MaterialIcon name="info" size={18} />
                  <AlertTitle className="text-xs font-semibold">
                    No Commercial-Ready Matches Found
                  </AlertTitle>
                  <AlertDescription className="text-xs">
                    Onboard an ethics-cleared TRL ≥ 4 prototype to match this factory bottleneck.
                  </AlertDescription>
                </Alert>
              ) : (
                matches.map((match, idx) => {
                  const isSelected = match.prototype.id === selectedMatchId;
                  const isLiveProto = match.prototype.data_source === "LIVE_INTAKE";

                  return (
                    <button
                      key={match.prototype.id}
                      type="button"
                      onClick={() => selectMatch(match.prototype.id)}
                      className={cn(
                        "w-full rounded-lg border p-3.5 text-left transition-all",
                        isSelected
                          ? "border-zinc-950 bg-zinc-50/90 ring-1 ring-zinc-950"
                          : "border-border bg-card hover:border-zinc-400 hover:bg-muted/20"
                      )}
                    >
                      <div className="flex flex-wrap items-start justify-between gap-2">
                        <div className="space-y-1">
                          <div className="flex flex-wrap items-center gap-1.5">
                            <Badge
                              variant={idx === 0 ? "default" : "secondary"}
                              className={
                                idx === 0
                                  ? "bg-zinc-950 font-mono text-[10px] text-white"
                                  : "font-mono text-[10px]"
                              }
                            >
                              #{idx + 1} · FIT {match.fit_score.toFixed(1)}/98
                            </Badge>
                            <Badge
                              variant="outline"
                              className="font-mono text-[10px] font-medium"
                            >
                              TRL {match.prototype.trl_level} · ETHICS OK
                            </Badge>
                            <Badge
                              variant="outline"
                              className={
                                isLiveProto
                                  ? "border-emerald-300 bg-emerald-50 font-mono text-[10px] text-emerald-800"
                                  : "border-amber-300 bg-amber-50 font-mono text-[10px] text-amber-800"
                              }
                            >
                              {isLiveProto ? "LIVE FAIR INTAKE" : "SIMULATED BENCHMARK"}
                            </Badge>
                          </div>

                          <h3 className="text-sm font-semibold text-foreground">
                            {match.prototype.title}
                          </h3>
                          <p className="text-xs text-muted-foreground">
                            {match.prototype.lead_researcher} · {match.prototype.department}
                          </p>
                        </div>

                        <div className="text-right">
                          <div className="font-mono text-sm font-bold text-emerald-800 tabular-nums">
                            {match.payback_months.toFixed(1)} mo payback
                          </div>
                          <div className="font-mono text-[11px] text-muted-foreground tabular-nums">
                            Saves {formatNairaCompact(match.projected_annual_savings_ngn)}/yr
                          </div>
                        </div>
                      </div>

                      <p className="mt-2 text-xs leading-relaxed text-zinc-700">
                        {match.match_rationale}
                      </p>

                      <Separator className="my-2.5" />

                      <div className="flex flex-wrap items-center justify-between gap-2 text-[11px]">
                        <div className="flex flex-wrap items-center gap-1">
                          {match.matched_tags.map((tag) => (
                            <Badge
                              key={tag}
                              variant="secondary"
                              className="font-mono text-[10px]"
                            >
                              {tag}
                            </Badge>
                          ))}
                        </div>
                        <span className="font-mono text-muted-foreground tabular-nums">
                          Pilot Budget: {formatNaira(match.prototype.pilot_cost_ngn)}
                        </span>
                      </div>
                    </button>
                  );
                })
              )}
            </TabsContent>

            <TabsContent value="registry" className="mt-0 space-y-2.5">
              {prototypes.map((proto) => {
                const isReady = proto.ethics_cleared && proto.trl_level >= 4;
                const isLiveProto = proto.data_source === "LIVE_INTAKE";
                return (
                  <div
                    key={proto.id}
                    className={cn(
                      "rounded-lg border p-3 text-xs",
                      isReady
                        ? "border-border bg-card"
                        : "border-dashed border-zinc-300 bg-muted/40 opacity-85"
                    )}
                  >
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <div>
                        <div className="flex flex-wrap items-center gap-1.5">
                          <Badge
                            variant="outline"
                            className={
                              isReady
                                ? "border-emerald-300 bg-emerald-50 font-mono text-[10px] text-emerald-800"
                                : "border-red-300 bg-red-50 font-mono text-[10px] text-red-800"
                            }
                          >
                            {isReady ? "COMMERCIAL READY" : "PRE-COMMERCIAL (GATE BLOCKED)"}
                          </Badge>
                          <Badge variant="secondary" className="font-mono text-[10px]">
                            TRL {proto.trl_level}
                          </Badge>
                          <Badge variant="outline" className="font-mono text-[10px]">
                            {isLiveProto ? "LIVE FAIR INTAKE" : "SIMULATED"}
                          </Badge>
                        </div>
                        <div className="mt-1 font-semibold text-foreground">
                          {proto.title}
                        </div>
                        <div className="text-[11px] text-muted-foreground">
                          {proto.lead_researcher} · {proto.department}
                        </div>
                      </div>
                      <div className="font-mono text-[11px] font-medium tabular-nums">
                        {formatNairaCompact(proto.pilot_cost_ngn)}
                      </div>
                    </div>
                  </div>
                );
              })}

              {preCommercialPrototypes.length > 0 && (
                <p className="pt-1 text-[11px] text-muted-foreground">
                  Note: {preCommercialPrototypes.length} pre-commercial prototype(s) with TRL &lt; 4
                  or pending LASUSTECH Research Ethics clearance are excluded from factory
                  matching.
                </p>
              )}
            </TabsContent>
          </CardContent>
        </Tabs>
      </Card>
    </div>
  );
}
