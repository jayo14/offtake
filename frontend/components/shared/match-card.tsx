import { MaterialIcon } from "@/components/material-icon";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { formatNaira, formatNairaCompact } from "@/lib/offtakeEngine";
import { getSectorSchematicSvg, isSvgDataUri } from "@/lib/prototypeVisuals";
import { cn } from "@/lib/utils";
import type { MatchResult } from "@/types/offtake";

interface MatchCardProps {
  match: MatchResult;
  rank: number;
  selected: boolean;
  onSelect: () => void;
}

export function MatchCard({ match, rank, selected, onSelect }: MatchCardProps) {
  const isTop = rank === 1;
  const isLive = match.prototype.data_source === "LIVE_INTAKE";
  const visualSrc =
    match.prototype.image_url ||
    getSectorSchematicSvg(match.prototype.sectors[0] ?? "Plastics & Packaging");
  const isSchematic = isSvgDataUri(visualSrc);

  return (
    <button
      type="button"
      onClick={onSelect}
      aria-pressed={selected}
      className="w-full text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-2xl"
    >
      <Card
        className={cn(
          "overflow-hidden transition-all",
          selected
            ? "border-primary bg-mint-surface/55 ring-2 ring-primary/30 shadow-sm"
            : "border-border bg-card hover:border-primary/40"
        )}
      >
        <div className="border-b border-zinc-200 bg-zinc-50">
          <img
            src={visualSrc}
            alt={`${match.prototype.title} visual`}
            className={
              isSchematic
                ? "h-32 w-full bg-zinc-50 object-contain p-2"
                : "h-32 w-full object-cover"
            }
          />
        </div>
        <CardContent className="space-y-3 p-4 sm:p-5">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div className="space-y-1.5">
              <div className="flex flex-wrap items-center gap-1.5">
                <Badge
                  className={
                    isTop
                      ? "bg-primary font-mono text-[10px] text-primary-foreground"
                      : "bg-secondary font-mono text-[10px] text-secondary-foreground"
                  }
                >
                  #{rank} MATCH · FIT {match.fit_score.toFixed(1)}/98
                </Badge>
                <Badge
                  variant="outline"
                  className="border-primary/30 bg-background font-mono text-[10px]"
                >
                  Ready for trial · TRL {match.prototype.trl_level} · Ethics OK
                </Badge>
                <Badge
                  variant="outline"
                  className={
                    isLive
                      ? "border-primary/40 bg-mint-surface font-mono text-[10px] text-primary"
                      : "border-warning-border bg-warning-surface font-mono text-[10px] text-warning"
                  }
                >
                  {isLive ? "LIVE FAIR INTAKE" : "SIMULATED BENCHMARK"}
                </Badge>
              </div>

              <h3 className="font-display text-lg font-semibold text-foreground">
                {match.prototype.title}
              </h3>
              <p className="text-xs text-muted-foreground">
                {match.prototype.lead_researcher} · {match.prototype.department}
              </p>
            </div>

            <div className="flex flex-col items-start sm:items-end">
              <div className="font-mono text-xl font-bold text-primary tabular-nums">
                {match.payback_months.toFixed(1)} mo payback
              </div>
              <div className="font-mono text-xs text-muted-foreground tabular-nums">
                Saves {formatNairaCompact(match.projected_annual_savings_ngn)}/yr
              </div>
            </div>
          </div>

          <p className="text-xs leading-relaxed text-foreground/90 sm:text-sm">
            {match.match_rationale}
          </p>

          <Separator />

          <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
            <div className="flex flex-wrap items-center gap-1.5">
              {match.matched_tags.map((tag) => (
                <Badge key={tag} variant="secondary" className="font-mono text-[10px]">
                  #{tag}
                </Badge>
              ))}
            </div>

            <div className="flex items-center gap-3 font-mono text-xs tabular-nums">
              <span className="text-muted-foreground">
                Pilot: {formatNaira(match.prototype.pilot_cost_ngn)}
              </span>
              {selected && (
                <span className="inline-flex items-center gap-1 font-semibold text-primary">
                  <MaterialIcon name="check_circle" size={16} filled />
                  Selected
                </span>
              )}
            </div>
          </div>
        </CardContent>
      </Card>
    </button>
  );
}
