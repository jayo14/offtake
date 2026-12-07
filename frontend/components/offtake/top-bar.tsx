"use client";

import { MaterialIcon } from "@/components/material-icon";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { useOfftakeStore } from "@/store/useOfftakeStore";

export function TopBar() {
  const engineMode = useOfftakeStore((s) => s.engineMode);
  const prototypesCount = useOfftakeStore((s) => s.prototypes.length);
  const readyCount = useOfftakeStore(
    (s) => s.prototypes.filter((p) => p.ethics_cleared && p.trl_level >= 4).length
  );
  const setIntakeModalOpen = useOfftakeStore((s) => s.setIntakeModalOpen);
  const setDossierPreviewOpen = useOfftakeStore((s) => s.setDossierPreviewOpen);

  const isLive = engineMode === "FASTAPI_LIVE";

  return (
    <header className="no-print sticky top-0 z-30 border-b border-border bg-card/95 backdrop-blur supports-backdrop-filter:bg-card/85">
      <div className="mx-auto flex max-w-[1600px] flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6">
        <div className="flex items-center gap-3">
          <div className="flex size-9 items-center justify-center rounded-lg bg-zinc-950 text-xs font-bold tracking-tight text-white shadow-xs">
            OT
          </div>
          <div className="flex flex-col">
            <div className="flex items-center gap-2">
              <span className="text-base font-semibold tracking-tight text-foreground">
                Offtake
              </span>
              <Badge
                variant="secondary"
                className="hidden border border-border font-medium text-muted-foreground sm:inline-flex"
              >
                <MaterialIcon name="handshake" size={14} className="mr-1" />
                MAN × LASUSTECH MoU Execution Engine
              </Badge>
            </div>
            <p className="text-xs text-muted-foreground">
              Turning Nigerian Research into Industrial Contracts · LRIDF 2026
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Tooltip>
            <TooltipTrigger
              render={
                <Badge
                  variant="outline"
                  className="hidden cursor-default gap-1.5 px-2.5 py-1 font-mono text-[11px] md:inline-flex"
                />
              }
            >
              <MaterialIcon name="verified" size={14} className="text-emerald-700" />
              {readyCount}/{prototypesCount} Gate-Cleared
            </TooltipTrigger>
            <TooltipContent>
              Commercial Readiness Gate: TRL ≥ 4 and LASUSTECH Research Ethics cleared
            </TooltipContent>
          </Tooltip>

          <Tooltip>
            <TooltipTrigger
              render={
                <Badge
                  variant="outline"
                  className={
                    isLive
                      ? "cursor-default gap-1.5 border-emerald-200 bg-emerald-50 px-2.5 py-1 font-mono text-[11px] font-medium text-emerald-800"
                      : "cursor-default gap-1.5 border-amber-200 bg-amber-50 px-2.5 py-1 font-mono text-[11px] font-medium text-amber-800"
                  }
                />
              }
            >
              <MaterialIcon
                name={isLive ? "cloud_done" : "offline_bolt"}
                size={14}
              />
              {isLive ? "FASTAPI LIVE" : "LOCAL OFFLINE MODE"}
            </TooltipTrigger>
            <TooltipContent>
              {isLive
                ? "Connected to FastAPI /api/v1 diagnostic & matchmaking engine"
                : "Running deterministic TypeScript parity engine (zero-network resilient)"}
            </TooltipContent>
          </Tooltip>

          <Button
            variant="outline"
            size="sm"
            onClick={() => setDossierPreviewOpen(true)}
            className="hidden sm:inline-flex"
          >
            <MaterialIcon name="description" size={16} />
            Preview A4 Dossier
          </Button>

          <Button
            size="sm"
            onClick={() => setIntakeModalOpen(true)}
            className="bg-zinc-950 text-white hover:bg-zinc-800"
          >
            <MaterialIcon name="add_circle" size={16} />
            Onboard Fair Prototype
          </Button>
        </div>
      </div>
    </header>
  );
}
