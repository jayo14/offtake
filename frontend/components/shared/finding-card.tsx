import { MaterialIcon } from "@/components/material-icon";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { formatNairaCompact } from "@/lib/offtakeEngine";
import { cn } from "@/lib/utils";
import type { DiagnosticFlag, RECPDiagnostic } from "@/types/offtake";

interface FindingCardProps {
  flag: DiagnosticFlag;
  diagnostic: RECPDiagnostic;
  scrapRatePct: number;
}

export function FindingCard({
  flag,
  diagnostic,
  scrapRatePct,
}: FindingCardProps) {
  const isCritical = flag.severity === "CRITICAL";

  let currentLabel = "";
  let limitLabel = "";
  let currentRatio = 50;
  let limitMarkerPct = 66;
  let whatThisMeans = flag.message;

  if (flag.code === "HIGH_DIESEL_DEPENDENCY") {
    currentLabel = `${diagnostic.diesel_share_pct.toFixed(1)}% diesel`;
    limitLabel = "66% limit";
    const maxScale = 100;
    currentRatio = Math.min(100, (diagnostic.diesel_share_pct / maxScale) * 100);
    limitMarkerPct = 66;
    whatThisMeans =
      "Your plant relies heavily on captive diesel generation, exposing margins to fuel price swings.";
  } else if (flag.code === "EXCESS_ENERGY_INTENSITY") {
    currentLabel = `${formatNairaCompact(diagnostic.plant_energy_cost_per_ton_ngn)}/t`;
    limitLabel = `${formatNairaCompact(diagnostic.benchmark_energy_cost_per_ton_ngn)}/t limit`;
    const maxScale = Math.max(
      diagnostic.plant_energy_cost_per_ton_ngn,
      diagnostic.benchmark_energy_cost_per_ton_ngn * 1.6
    );
    currentRatio = Math.min(
      100,
      (diagnostic.plant_energy_cost_per_ton_ngn / maxScale) * 100
    );
    limitMarkerPct = Math.min(
      90,
      (diagnostic.benchmark_energy_cost_per_ton_ngn / maxScale) * 100
    );
    whatThisMeans =
      "You spend more on energy per ton of output than the sector benchmark, indicating thermal or motor losses.";
  } else {
    currentLabel = `${scrapRatePct.toFixed(1)}% scrap`;
    limitLabel = `${diagnostic.benchmark_scrap_rate_pct.toFixed(1)}% target`;
    const maxScale = Math.max(scrapRatePct * 1.25, diagnostic.benchmark_scrap_rate_pct * 3, 12);
    currentRatio = Math.min(100, (scrapRatePct / maxScale) * 100);
    limitMarkerPct = Math.min(
      90,
      (diagnostic.benchmark_scrap_rate_pct / maxScale) * 100
    );
    whatThisMeans =
      "Material rejects exceed your sector target, turning paid raw inputs into avoidable scrap.";
  }

  return (
    <Card
      className={cn(
        "border shadow-xs",
        isCritical
          ? "border-destructive/35 bg-destructive/5"
          : "border-warning-border bg-warning-surface/60"
      )}
    >
      <CardContent className="space-y-3 p-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <MaterialIcon
              name={isCritical ? "error" : "warning"}
              size={18}
              className={isCritical ? "text-destructive" : "text-warning"}
            />
            <span className="font-mono text-xs font-semibold tracking-tight text-foreground">
              {flag.code.replaceAll("_", " ")}
            </span>
          </div>
          <Badge
            variant="outline"
            className={cn(
              "font-mono text-[10px] font-semibold",
              isCritical
                ? "border-destructive/40 text-destructive"
                : "border-warning-border text-warning"
            )}
          >
            {flag.severity}
          </Badge>
        </div>

        {/* Value vs Limit Bar */}
        <div className="space-y-1.5">
          <div className="flex items-center justify-between font-mono text-[11px] tabular-nums">
            <span className="font-semibold text-foreground">{currentLabel}</span>
            <span className="text-muted-foreground">{limitLabel}</span>
          </div>
          <div className="relative h-2.5 w-full overflow-hidden rounded-full bg-muted">
            <div
              className={cn(
                "h-full rounded-full transition-all",
                isCritical ? "bg-destructive" : "bg-amber-600 dark:bg-amber-400"
              )}
              style={{ width: `${currentRatio}%` }}
            />
            <div
              aria-hidden="true"
              className="absolute inset-y-0 w-0.5 bg-foreground"
              style={{ left: `${limitMarkerPct}%` }}
            />
          </div>
        </div>

        <p className="text-xs leading-relaxed text-foreground/90">
          <span className="font-semibold">What this means: </span>
          {whatThisMeans}
        </p>
      </CardContent>
    </Card>
  );
}
