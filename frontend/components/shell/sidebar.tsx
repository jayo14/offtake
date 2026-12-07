"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { MaterialIcon } from "@/components/material-icon";
import { useTheme, type ThemeMode } from "@/components/theme-provider";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { cn } from "@/lib/utils";
import { useOfftakeStore } from "@/store/useOfftakeStore";

const NAV_ITEMS = [
  { href: "/app", label: "Home", icon: "home", exact: true },
  {
    href: "/app/plant",
    label: "My pilot",
    icon: "factory",
    matchPrefixes: ["/app/plant", "/app/diagnosis", "/app/match", "/app/contract"],
  },
  { href: "/app/registry", label: "Prototype registry", icon: "science" },
  { href: "/app/contracts", label: "Contracts", icon: "description" },
  { href: "/app/help", label: "Help", icon: "help" },
];

export function Sidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const { mode, setMode } = useTheme();

  const hasRunDiagnostic = useOfftakeStore((s) => s.hasRunDiagnostic);
  const activeChallenge = useOfftakeStore((s) => s.activeChallenge);
  const form = useOfftakeStore((s) => s.form);
  const engineMode = useOfftakeStore((s) => s.engineMode);
  const authUser = useOfftakeStore((s) => s.authUser);
  const signOut = useOfftakeStore((s) => s.signOut);

  const isLive = engineMode === "FASTAPI_LIVE";

  const cycleTheme = () => {
    const order: ThemeMode[] = ["system", "light", "dark"];
    const next = order[(order.indexOf(mode) + 1) % order.length];
    setMode(next);
  };

  const handleSignOut = () => {
    signOut();
    router.replace("/login");
  };

  return (
    <aside className="no-print hidden min-[800px]:fixed min-[800px]:inset-y-0 min-[800px]:left-0 min-[800px]:z-30 min-[800px]:flex min-[800px]:w-64 min-[800px]:flex-col border-r border-sidebar-border bg-sidebar text-sidebar-foreground">
      {/* Brand */}
      <div className="flex h-16 items-center gap-2.5 px-5 border-b border-sidebar-border">
        <Link href="/" className="flex items-center gap-2.5 focus-visible:outline-none">
          <div className="flex size-8 items-center justify-center rounded-lg bg-[#0a1a14] font-display text-xs font-bold text-[#7ee0b8]">
            OT
          </div>
          <span className="font-display text-lg font-semibold tracking-tight">
            offtake
          </span>
        </Link>
      </div>

      {/* Plant Card at Top */}
      <div className="p-4">
        <Link
          href="/app/plant"
          className="block rounded-xl border border-border bg-surface-alt p-3 transition-colors hover:border-primary/50"
        >
          <div className="flex items-center justify-between gap-2">
            <span className="font-mono text-[10px] tracking-wider text-muted-foreground uppercase">
              Active Plant
            </span>
            <Badge
              variant="outline"
              className={
                hasRunDiagnostic
                  ? "border-primary/30 bg-accent font-mono text-[9px] text-accent-foreground"
                  : "font-mono text-[9px] text-muted-foreground"
              }
            >
              {hasRunDiagnostic ? "AUDITED" : "FIRST RUN"}
            </Badge>
          </div>
          <div className="mt-1.5 truncate text-xs font-semibold text-foreground">
            {hasRunDiagnostic ? activeChallenge.company_name : form.company_name}
          </div>
          <div className="mt-0.5 truncate text-[11px] text-muted-foreground">
            {hasRunDiagnostic ? activeChallenge.sector : "Ready for RECP baseline"}
          </div>
        </Link>
      </div>

      {/* Navigation Links */}
      <nav aria-label="Workspace navigation" className="flex-1 space-y-1 px-3">
        {NAV_ITEMS.map((item) => {
          const isActive = item.exact
            ? pathname === item.href
            : item.matchPrefixes
              ? item.matchPrefixes.some((p) => pathname.startsWith(p))
              : pathname.startsWith(item.href);

          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex min-h-[44px] items-center gap-3 rounded-xl px-3 text-sm font-medium transition-colors",
                isActive
                  ? "bg-sidebar-accent text-sidebar-accent-foreground font-semibold"
                  : "text-muted-foreground hover:bg-muted hover:text-foreground"
              )}
            >
              <MaterialIcon
                name={item.icon}
                size={20}
                filled={isActive}
                className={isActive ? "text-primary" : undefined}
              />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>

      {/* Bottom: Theme, User & Online/Offline Status */}
      <div className="space-y-2.5 border-t border-sidebar-border p-4">
        <div className="flex items-center justify-between gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={cycleTheme}
            className="min-h-[44px] flex-1 justify-start gap-2 text-xs"
            aria-label={`Theme mode: ${mode}. Click to switch.`}
          >
            <MaterialIcon
              name={
                mode === "dark"
                  ? "dark_mode"
                  : mode === "light"
                    ? "light_mode"
                    : "contrast"
              }
              size={16}
            />
            <span className="capitalize">{mode} theme</span>
          </Button>
          <Button
            variant="ghost"
            size="icon"
            onClick={handleSignOut}
            className="min-h-[44px] min-w-[44px]"
            aria-label="Sign out"
            title="Sign out"
          >
            <MaterialIcon name="logout" size={18} />
          </Button>
        </div>

        <Separator />

        <div className="flex items-center justify-between gap-2 text-[11px]">
          <div className="flex items-center gap-1.5 truncate font-mono">
            <span
              className={cn(
                "size-2 rounded-full shrink-0",
                isLive ? "bg-[#0b5d45] dark:bg-[#7ee0b8]" : "bg-amber-600"
              )}
            />
            <span className="truncate font-medium">
              {isLive ? "FASTAPI LIVE" : "LOCAL OFFLINE"}
            </span>
          </div>
          {authUser && (
            <span className="truncate text-muted-foreground">{authUser.name}</span>
          )}
        </div>
      </div>
    </aside>
  );
}
