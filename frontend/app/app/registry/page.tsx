"use client";

import { useState } from "react";
import { MaterialIcon } from "@/components/material-icon";
import { PrototypeIntakeModal } from "@/components/offtake/prototype-intake-modal";
import { RegistryRow } from "@/components/shared/registry-row";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { SECTOR_LIST } from "@/lib/offtakeEngine";
import { cn } from "@/lib/utils";
import { useOfftakeStore } from "@/store/useOfftakeStore";
import type { SectorName } from "@/types/offtake";

type ReadinessFilter = "ready" | "live" | "all";

export default function RegistryPage() {
  const prototypes = useOfftakeStore((s) => s.prototypes);
  const setIntakeModalOpen = useOfftakeStore((s) => s.setIntakeModalOpen);
  const lastOnboardedPrototype = useOfftakeStore((s) => s.lastOnboardedPrototype);
  const clearLastOnboarded = useOfftakeStore((s) => s.clearLastOnboarded);

  const [readinessFilter, setReadinessFilter] = useState<ReadinessFilter>("ready");
  const [sectorFilter, setSectorFilter] = useState<SectorName | "ALL">("ALL");

  const filtered = prototypes.filter((p) => {
    const isReady = p.ethics_cleared && p.trl_level >= 4;
    if (readinessFilter === "ready" && !isReady) return false;
    if (readinessFilter === "live" && p.data_source !== "LIVE_INTAKE") return false;
    if (sectorFilter !== "ALL" && !p.sectors.includes(sectorFilter)) return false;
    return true;
  });

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <div className="font-mono text-xs tracking-wider text-primary uppercase">
            LASUSTECH × LRIDF 2026
          </div>
          <h1 className="font-display mt-1 text-2xl font-semibold tracking-tight sm:text-3xl">
            Verified prototype{" "}
            <span className="font-serif-accent text-primary">registry</span>
          </h1>
          <p className="mt-1 text-xs text-muted-foreground">
            Commercial Readiness Gate requires TRL ≥ 4 and Research Ethics Committee clearance.
          </p>
        </div>

        <Button
          onClick={() => setIntakeModalOpen(true)}
          className="min-h-[44px] bg-primary text-primary-foreground hover:bg-primary/90"
        >
          <MaterialIcon name="add_circle" size={18} />
          Onboard Fair Prototype
        </Button>
      </div>

      {lastOnboardedPrototype && (
        <Alert className="border-primary/30 bg-mint-surface">
          <MaterialIcon
            name={lastOnboardedPrototype.is_commercial_ready ? "check_circle" : "info"}
            size={18}
            className="text-primary"
          />
          <div className="flex w-full items-start justify-between gap-3">
            <div>
              <AlertTitle className="text-xs font-semibold">
                Onboarded: {lastOnboardedPrototype.title}
              </AlertTitle>
              <AlertDescription className="text-xs">
                {lastOnboardedPrototype.is_commercial_ready
                  ? "Gate passed (TRL ≥ 4 & Ethics cleared). Available for factory matching."
                  : "Stored as Pre-Commercial and excluded from factory matching."}
              </AlertDescription>
            </div>
            <Button
              variant="ghost"
              size="icon-xs"
              onClick={clearLastOnboarded}
              aria-label="Dismiss"
            >
              <MaterialIcon name="close" size={16} />
            </Button>
          </div>
        </Alert>
      )}

      {/* Filter Chips */}
      <div className="flex flex-wrap items-center gap-2">
        {(
          [
            { id: "ready", label: "Gate-Cleared (TRL ≥ 4)" },
            { id: "live", label: "Live Fair Intake" },
            { id: "all", label: "All (incl. Pre-Commercial)" },
          ] as const
        ).map((chip) => (
          <Button
            key={chip.id}
            variant={readinessFilter === chip.id ? "default" : "outline"}
            size="sm"
            onClick={() => setReadinessFilter(chip.id)}
            className={cn(
              "min-h-[38px] rounded-full text-xs",
              readinessFilter === chip.id && "bg-primary text-primary-foreground"
            )}
          >
            {chip.label}
          </Button>
        ))}

        <div className="h-5 w-px bg-border mx-1 hidden sm:block" />

        <Button
          variant={sectorFilter === "ALL" ? "secondary" : "ghost"}
          size="sm"
          onClick={() => setSectorFilter("ALL")}
          className="min-h-[38px] rounded-full text-xs"
        >
          All Sectors
        </Button>
        {SECTOR_LIST.map((sector) => (
          <Button
            key={sector}
            variant={sectorFilter === sector ? "secondary" : "ghost"}
            size="sm"
            onClick={() => setSectorFilter(sector)}
            className="min-h-[38px] rounded-full text-xs"
          >
            {sector}
          </Button>
        ))}
      </div>

      <div className="space-y-3">
        {filtered.length === 0 ? (
          <Alert>
            <MaterialIcon name="filter_list_off" size={18} />
            <AlertTitle className="text-xs font-semibold">
              No prototypes match these filters
            </AlertTitle>
            <AlertDescription className="text-xs">
              Try clearing the sector filter or onboard a new LRIDF 2026 exhibit.
            </AlertDescription>
          </Alert>
        ) : (
          filtered.map((proto) => (
            <RegistryRow key={proto.id} prototype={proto} />
          ))
        )}
      </div>

      <PrototypeIntakeModal />
    </div>
  );
}
