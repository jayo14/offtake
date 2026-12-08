"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { MaterialIcon } from "@/components/material-icon";
import { cn } from "@/lib/utils";
import { useOfftakeStore } from "@/store/useOfftakeStore";

export const PILOT_STEPS = [
  { href: "/app/plant", label: "Your plant", short: "1. Plant", step: 1 },
  { href: "/app/diagnosis", label: "What you're losing", short: "2. Losses", step: 2 },
  { href: "/app/match", label: "Pick a solution", short: "3. Match", step: 3 },
  { href: "/app/contract", label: "Sign the pilot", short: "4. Contract", step: 4 },
] as const;

export function StepBar() {
  const pathname = usePathname();
  const hasRunDiagnostic = useOfftakeStore((s) => s.hasRunDiagnostic);
  const matches = useOfftakeStore((s) => s.matches);
  const selectedMatchId = useOfftakeStore((s) => s.selectedMatchId);

  const currentStep =
    PILOT_STEPS.find((s) => pathname.startsWith(s.href))?.step ?? 1;

  const isFlowRoute = PILOT_STEPS.some((s) => pathname.startsWith(s.href));
  if (!isFlowRoute) return null;

  const isUnlocked = (step: number) => {
    if (step === 1) return true;
    if (step === 2 || step === 3) return hasRunDiagnostic;
    if (step === 4) {
      return hasRunDiagnostic && matches.length > 0 && Boolean(selectedMatchId);
    }
    return false;
  };

  return (
    <nav
      aria-label="Pilot workflow progress"
      className="no-print mb-6 rounded-2xl border border-border bg-card p-2 shadow-xs"
    >
      <ol className="grid grid-cols-2 gap-1.5 sm:grid-cols-4">
        {PILOT_STEPS.map((item) => {
          const active = pathname.startsWith(item.href);
          const unlocked = isUnlocked(item.step);

          if (!unlocked) {
            return (
              <li key={item.href}>
                <div
                  aria-disabled="true"
                  className="flex min-h-[44px] cursor-not-allowed items-center gap-2 rounded-xl px-3 py-2 text-xs text-muted-foreground/60"
                >
                  <span className="flex size-6 shrink-0 items-center justify-center rounded-full border border-border font-mono text-[11px]">
                    {item.step}
                  </span>
                  <span className="truncate font-medium">{item.label}</span>
                </div>
              </li>
            );
          }

          return (
            <li key={item.href}>
              <Link
                href={item.href}
                aria-current={active ? "step" : undefined}
                className={cn(
                  "flex min-h-[44px] items-center gap-2 rounded-xl px-3 py-2 text-xs transition-colors",
                  active
                    ? "bg-primary text-primary-foreground font-semibold shadow-xs"
                    : "text-foreground hover:bg-muted"
                )}
              >
                <span
                  className={cn(
                    "flex size-6 shrink-0 items-center justify-center rounded-full font-mono text-[11px]",
                    active
                      ? "bg-primary-foreground/20 text-primary-foreground"
                      : "bg-accent text-accent-foreground"
                  )}
                >
                  {item.step < currentStep ? (
                    <MaterialIcon name="check" size={14} />
                  ) : (
                    item.step
                  )}
                </span>
                <span className="truncate">{item.label}</span>
              </Link>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
