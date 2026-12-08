import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { formatNaira } from "@/lib/offtakeEngine";
import { getSectorSchematicSvg, isSvgDataUri } from "@/lib/prototypeVisuals";
import type { ResearchPrototype } from "@/types/offtake";

export function RegistryRow({ prototype }: { prototype: ResearchPrototype }) {
  const isReady = prototype.ethics_cleared && prototype.trl_level >= 4;
  const isLive = prototype.data_source === "LIVE_INTAKE";
  const visualSrc =
    prototype.image_url ||
    getSectorSchematicSvg(prototype.sectors[0] ?? "Plastics & Packaging");
  const isSchematic = isSvgDataUri(visualSrc);

  return (
    <Card className="overflow-hidden border-border bg-card shadow-xs">
      <div className="border-b border-zinc-200 bg-zinc-50">
        <img
          src={visualSrc}
          alt={`${prototype.title} schematic or photo`}
          className={
            isSchematic
              ? "h-36 w-full bg-zinc-50 object-contain p-2"
              : "h-36 w-full object-cover"
          }
        />
      </div>
      <CardContent className="flex flex-col gap-3 p-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="space-y-1.5">
          <div className="flex flex-wrap items-center gap-1.5">
            <Badge
              variant="outline"
              className={
                isReady
                  ? "border-primary/30 bg-mint-surface font-mono text-[10px] font-semibold text-primary"
                  : "border-destructive/35 bg-destructive/10 font-mono text-[10px] font-semibold text-destructive"
              }
            >
              {isReady
                ? `Ready for pilot · TRL ${prototype.trl_level}`
                : `Pre-commercial · TRL ${prototype.trl_level} (Blocked)`}
            </Badge>
            <Badge variant="secondary" className="font-mono text-[10px]">
              {prototype.ethics_cleared ? "Ethics cleared" : "Ethics pending"}
            </Badge>
            <Badge
              variant="outline"
              className={
                isLive
                  ? "border-primary/30 bg-mint-surface font-mono text-[10px] text-primary"
                  : "border-warning-border bg-warning-surface font-mono text-[10px] text-warning"
              }
            >
              {isLive ? "LIVE FAIR INTAKE" : "SIMULATED BENCHMARK"}
            </Badge>
          </div>

          <h3 className="font-display text-base font-semibold text-foreground">
            {prototype.title}
          </h3>
          <p className="text-xs text-muted-foreground">
            {prototype.lead_researcher} · {prototype.department}
          </p>
          <p className="max-w-2xl text-xs leading-relaxed text-foreground/85">
            {prototype.summary}
          </p>

          <div className="flex flex-wrap items-center gap-1.5 pt-1">
            {prototype.sectors.map((sec) => (
              <Badge key={sec} variant="outline" className="text-[10px]">
                {sec}
              </Badge>
            ))}
            {prototype.capability_tags.map((tag) => (
              <Badge key={tag} variant="secondary" className="font-mono text-[10px]">
                #{tag}
              </Badge>
            ))}
          </div>
        </div>

        <div className="shrink-0 space-y-1 font-mono text-xs sm:text-right tabular-nums">
          <div className="text-muted-foreground">30-day pilot budget</div>
          <div className="text-base font-bold text-foreground">
            {formatNaira(prototype.pilot_cost_ngn)}
          </div>
          <div className="text-[11px] text-primary">
            {(prototype.energy_gain_ratio * 100).toFixed(0)}% energy ·{" "}
            {(prototype.scrap_reduction_ratio * 100).toFixed(0)}% scrap cut
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
