"use client";

import { useEffect } from "react";
import { MaterialIcon } from "@/components/material-icon";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { ContractPacketRail } from "@/components/offtake/contract-packet-rail";
import { FactoryIntakeRail } from "@/components/offtake/factory-intake-rail";
import { PilotDossierModal } from "@/components/offtake/pilot-dossier-modal";
import { PrototypeIntakeModal } from "@/components/offtake/prototype-intake-modal";
import { RecpDiagnosticCenter } from "@/components/offtake/recp-diagnostic-center";
import { TopBar } from "@/components/offtake/top-bar";
import { useOfftakeStore } from "@/store/useOfftakeStore";

export default function Home() {
  const initialize = useOfftakeStore((s) => s.initialize);
  const lastOnboardedPrototype = useOfftakeStore((s) => s.lastOnboardedPrototype);
  const clearLastOnboarded = useOfftakeStore((s) => s.clearLastOnboarded);

  useEffect(() => {
    void initialize();
  }, [initialize]);

  return (
    <div className="flex min-h-screen flex-col bg-zinc-50">
      <TopBar />

      <main className="no-print mx-auto w-full max-w-[1600px] flex-1 px-4 py-5 sm:px-6">
        {lastOnboardedPrototype && (
          <Alert className="mb-4 border-emerald-200 bg-emerald-50/80 text-emerald-950">
            <MaterialIcon
              name={lastOnboardedPrototype.is_commercial_ready ? "check_circle" : "info"}
              size={18}
              className="text-emerald-700"
            />
            <div className="flex w-full items-start justify-between gap-4">
              <div>
                <AlertTitle className="text-xs font-semibold">
                  Prototype Onboarded: {lastOnboardedPrototype.title}
                </AlertTitle>
                <AlertDescription className="text-xs">
                  {lastOnboardedPrototype.is_commercial_ready
                    ? "Commercial Readiness Gate passed (TRL ≥ 4 & Ethics Cleared). Match rankings updated live."
                    : "Saved as Pre-Commercial (TRL < 4 or Ethics pending) and excluded from factory matching."}
                </AlertDescription>
              </div>
              <Button
                variant="ghost"
                size="icon-xs"
                onClick={clearLastOnboarded}
                aria-label="Dismiss notification"
              >
                <MaterialIcon name="close" size={16} />
              </Button>
            </div>
          </Alert>
        )}

        {/* 12-Column Executive Workspace: Left (4) | Center (5) | Right (3) */}
        <div className="grid grid-cols-1 items-start gap-5 lg:grid-cols-12">
          <section className="lg:col-span-4">
            <FactoryIntakeRail />
          </section>

          <section className="lg:col-span-5">
            <RecpDiagnosticCenter />
          </section>

          <section className="lg:col-span-3">
            <ContractPacketRail />
          </section>
        </div>
      </main>

      <PrototypeIntakeModal />
      <PilotDossierModal />
    </div>
  );
}
