"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { MaterialIcon } from "@/components/material-icon";
import { Button } from "@/components/ui/button";
import { useOfftakeStore } from "@/store/useOfftakeStore";

export function ActionBar() {
  const pathname = usePathname();
  const router = useRouter();
  const hasRunDiagnostic = useOfftakeStore((s) => s.hasRunDiagnostic);
  const matches = useOfftakeStore((s) => s.matches);
  const selectedMatchId = useOfftakeStore((s) => s.selectedMatchId);
  const isLoading = useOfftakeStore((s) => s.isLoading);
  const runDiagnostic = useOfftakeStore((s) => s.runDiagnostic);
  const markContractExported = useOfftakeStore((s) => s.markContractExported);

  let backHref: string | null = null;
  let nextLabel: string | null = null;
  let onNext: (() => void | Promise<void>) | null = null;
  let nextDisabled = false;

  if (pathname.startsWith("/app/plant")) {
    backHref = "/app";
    nextLabel = isLoading ? "Calculating..." : "Run RECP Diagnostic";
    nextDisabled = isLoading;
    onNext = async () => {
      const ok = await runDiagnostic();
      if (ok) router.push("/app/diagnosis");
    };
  } else if (pathname.startsWith("/app/diagnosis")) {
    backHref = "/app/plant";
    nextLabel = "Next: Pick a solution";
    nextDisabled = !hasRunDiagnostic;
    onNext = () => router.push("/app/match");
  } else if (pathname.startsWith("/app/match")) {
    backHref = "/app/diagnosis";
    nextLabel = "Next: Sign the pilot";
    nextDisabled = !hasRunDiagnostic || matches.length === 0 || !selectedMatchId;
    onNext = () => router.push("/app/contract");
  } else if (pathname.startsWith("/app/contract")) {
    backHref = "/app/match";
    nextLabel = "Print / Save A4 PDF";
    nextDisabled = !hasRunDiagnostic || matches.length === 0 || !selectedMatchId;
    onNext = () => {
      markContractExported();
      window.print();
    };
  }

  if (!backHref && !nextLabel) return null;

  return (
    <div className="no-print pointer-events-none fixed right-0 bottom-4 left-0 z-20 hidden min-[800px]:block min-[800px]:pl-64">
      <div className="mx-auto flex max-w-5xl justify-end px-6">
        <div className="pointer-events-auto flex items-center gap-2 rounded-2xl border border-border bg-card/95 p-2 shadow-lg backdrop-blur">
          {backHref && (
            <Button
              variant="outline"
              size="sm"
              className="min-h-[44px] px-4"
              render={<Link href={backHref} />}
            >
              <MaterialIcon name="arrow_back" size={16} />
              Back
            </Button>
          )}
          {nextLabel && onNext && (
            <Button
              size="sm"
              disabled={nextDisabled}
              onClick={() => void onNext()}
              className="min-h-[44px] bg-primary px-5 text-primary-foreground hover:bg-primary/90"
            >
              <span>{nextLabel}</span>
              <MaterialIcon name="arrow_forward" size={16} />
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}
