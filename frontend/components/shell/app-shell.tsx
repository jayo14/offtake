"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { MaterialIcon } from "@/components/material-icon";
import { ActionBar } from "@/components/shell/action-bar";
import { Sidebar } from "@/components/shell/sidebar";
import { StepBar } from "@/components/shell/step-bar";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useOfftakeStore } from "@/store/useOfftakeStore";

const MOBILE_TABS = [
  { href: "/app", label: "Home", icon: "home", exact: true },
  {
    href: "/app/plant",
    label: "Pilot",
    icon: "factory",
    matchPrefixes: ["/app/plant", "/app/diagnosis", "/app/match", "/app/contract"],
  },
  { href: "/app/registry", label: "Registry", icon: "science" },
  { href: "/app/contracts", label: "Contracts", icon: "description" },
];

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const hasRunDiagnostic = useOfftakeStore((s) => s.hasRunDiagnostic);
  const runDiagnostic = useOfftakeStore((s) => s.runDiagnostic);

  const handleFloatingAction = async () => {
    if (pathname.startsWith("/app/plant")) {
      const ok = await runDiagnostic();
      if (ok) router.push("/app/diagnosis");
    } else if (pathname.startsWith("/app/diagnosis")) {
      router.push("/app/match");
    } else if (pathname.startsWith("/app/match")) {
      router.push("/app/contract");
    } else if (!hasRunDiagnostic) {
      router.push("/app/plant");
    } else {
      router.push("/app/diagnosis");
    }
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Sidebar />

      <div className="min-[800px]:pl-64 print:pl-0">
        <main className="mx-auto max-w-5xl px-4 pt-5 pb-28 sm:px-6 min-[800px]:pb-24 print:max-w-none print:p-0">
          <StepBar />
          {children}
        </main>
      </div>

      <ActionBar />

      {/* Mobile < 800px Bottom Tab Bar + Floating Primary Action */}
      <div className="no-print fixed right-0 bottom-0 left-0 z-30 min-[800px]:hidden">
        <div className="pointer-events-none flex justify-end px-4 pb-3">
          <Button
            onClick={() => void handleFloatingAction()}
            className="pointer-events-auto min-h-[48px] rounded-full bg-primary px-5 text-primary-foreground shadow-lg hover:bg-primary/90"
            aria-label={
              pathname.startsWith("/app/plant")
                ? "Run RECP Diagnostic"
                : hasRunDiagnostic
                  ? "Continue pilot flow"
                  : "Start plant diagnostic"
            }
          >
            <MaterialIcon name="bolt" size={18} />
            <span className="text-xs font-semibold">
              {pathname.startsWith("/app/plant")
                ? "Diagnose"
                : hasRunDiagnostic
                  ? "Continue"
                  : "Start Pilot"}
            </span>
          </Button>
        </div>

        <nav
          aria-label="Mobile navigation"
          className="grid grid-cols-4 border-t border-border bg-card/95 backdrop-blur"
        >
          {MOBILE_TABS.map((tab) => {
            const active = tab.exact
              ? pathname === tab.href
              : tab.matchPrefixes
                ? tab.matchPrefixes.some((p) => pathname.startsWith(p))
                : pathname.startsWith(tab.href);

            return (
              <Link
                key={tab.href}
                href={tab.href}
                className={cn(
                  "flex min-h-[52px] flex-col items-center justify-center gap-0.5 text-[11px] font-medium",
                  active ? "text-primary font-semibold" : "text-muted-foreground"
                )}
              >
                <MaterialIcon name={tab.icon} size={20} filled={active} />
                <span>{tab.label}</span>
              </Link>
            );
          })}
        </nav>
      </div>
    </div>
  );
}
