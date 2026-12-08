"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { MaterialIcon } from "@/components/material-icon";
import { KpiCard } from "@/components/shared/kpi-card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { formatNairaCompact } from "@/lib/offtakeEngine";
import { useOfftakeStore } from "@/store/useOfftakeStore";

export default function DashboardHomePage() {
  const router = useRouter();
  const hasRunDiagnostic = useOfftakeStore((s) => s.hasRunDiagnostic);
  const factories = useOfftakeStore((s) => s.factories);
  const activeChallenge = useOfftakeStore((s) => s.activeChallenge);
  const diagnostic = useOfftakeStore((s) => s.diagnostic);
  const matches = useOfftakeStore((s) => s.matches);
  const contracts = useOfftakeStore((s) => s.contracts);
  const selectPreset = useOfftakeStore((s) => s.selectPreset);

  const handleTryBenchmark = (id: string) => {
    selectPreset(id);
    router.push("/app/plant");
  };

  if (!hasRunDiagnostic) {
    return (
      <div className="space-y-6">
        <Card className="border-primary/25 bg-mint-surface/50 shadow-xs">
          <CardHeader className="space-y-2">
            <Badge className="w-fit bg-primary font-mono text-[10px] text-primary-foreground">
              FIRST RUN · ZERO HARDWARE REQUIRED
            </Badge>
            <CardTitle className="font-display text-2xl font-semibold tracking-tight sm:text-3xl">
              Measure what your plant{" "}
              <span className="font-serif-accent text-primary">loses</span> before
              you spend a Naira
            </CardTitle>
            <CardDescription className="max-w-xl text-sm text-foreground/80">
              Enter your monthly diesel, grid electricity, output tonnage, and scrap
              rate. Offtake calculates your annual Naira leak and matches you with
              vetted LASUSTECH engineering prototypes.
            </CardDescription>
          </CardHeader>
          <CardContent className="flex flex-wrap items-center gap-3">
            <Button
              render={<Link href="/app/plant" />}
              className="min-h-[44px] bg-primary px-6 text-primary-foreground hover:bg-primary/90"
            >
              <MaterialIcon name="factory" size={18} />
              Enter your plant numbers
            </Button>
            <Button
              variant="outline"
              render={<Link href="/app/registry" />}
              className="min-h-[44px]"
            >
              <MaterialIcon name="science" size={18} />
              Browse prototype registry
            </Button>
          </CardContent>
        </Card>

        <div className="space-y-3">
          <div className="flex items-center justify-between gap-2">
            <h2 className="font-display text-lg font-semibold">
              Or try a simulated MAN sector benchmark
            </h2>
            <Badge
              variant="outline"
              className="border-warning-border bg-warning-surface font-mono text-[10px] text-warning"
            >
              SIMULATED BENCHMARK
            </Badge>
          </div>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {factories.map((factory) => (
              <Card
                key={factory.id}
                className="border-border bg-card transition-colors hover:border-primary/40"
              >
                <CardContent className="flex flex-col justify-between gap-3 p-4">
                  <div>
                    <div className="font-mono text-[10px] text-primary uppercase">
                      {factory.sector}
                    </div>
                    <h3 className="font-display mt-1 text-base font-semibold">
                      {factory.company_name}
                    </h3>
                    <p className="mt-1 line-clamp-2 text-xs text-muted-foreground">
                      {factory.problem_narrative}
                    </p>
                  </div>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handleTryBenchmark(factory.id)}
                    className="min-h-[40px] w-fit text-xs"
                  >
                    <MaterialIcon name="play_arrow" size={16} />
                    Load into Step 1
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    );
  }

  const topMatch = matches[0];

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <div className="font-mono text-xs tracking-wider text-primary uppercase">
            Workspace Overview
          </div>
          <h1 className="font-display mt-1 text-2xl font-semibold tracking-tight sm:text-3xl">
            {activeChallenge.company_name}
          </h1>
          <p className="mt-0.5 text-xs text-muted-foreground">
            {activeChallenge.sector} · {activeChallenge.location}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Button
            render={<Link href="/app/plant" />}
            variant="outline"
            className="min-h-[44px]"
          >
            <MaterialIcon name="edit" size={16} />
            1. Edit plant
          </Button>
          <Button
            render={<Link href="/app/diagnosis" />}
            className="min-h-[44px] bg-primary text-primary-foreground"
          >
            2. View losses
            <MaterialIcon name="arrow_forward" size={16} />
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <KpiCard
          label="Recoverable loss / yr"
          value={formatNairaCompact(diagnostic.total_recoverable_loss_ngn)}
          caption="Annual energy and scrap margin at stake."
          icon="savings"
          highlight
        />
        <KpiCard
          label="Top prototype payback"
          value={topMatch ? `${topMatch.payback_months.toFixed(1)} mo` : "—"}
          caption={
            topMatch ? topMatch.prototype.title : "No eligible match found yet."
          }
          icon="schedule"
        />
        <KpiCard
          label="Session dossiers"
          value={String(contracts.length)}
          caption="30-day pilot contracts saved or exported."
          icon="description"
        />
      </div>

      {/* Linear 4-step pilot flow */}
      <Card className="border-border bg-card shadow-xs">
        <CardHeader className="pb-2">
          <CardTitle className="font-display text-base">
            4-Step Pilot Pipeline
          </CardTitle>
          <CardDescription className="text-xs">
            Follow the sequential flow: Plant → Losing → Solution → Pilot.
          </CardDescription>
        </CardHeader>
        <CardContent className="grid grid-cols-1 gap-2 sm:grid-cols-4">
          <Button
            variant="outline"
            render={<Link href="/app/plant" />}
            className="min-h-[44px] justify-start text-xs"
          >
            1. Your plant
          </Button>
          <Button
            variant="outline"
            render={<Link href="/app/diagnosis" />}
            className="min-h-[44px] justify-start text-xs"
          >
            2. What you&apos;re losing
          </Button>
          <Button
            variant="outline"
            render={<Link href="/app/match" />}
            className="min-h-[44px] justify-start text-xs"
          >
            3. Pick a solution
          </Button>
          <Button
            render={<Link href="/app/contract" />}
            className="min-h-[44px] justify-start bg-primary text-xs text-primary-foreground"
          >
            4. Sign the pilot
          </Button>
        </CardContent>
      </Card>

      {/* Always-available Benchmark Switcher */}
      <div className="space-y-3">
        <div className="flex items-center justify-between gap-2">
          <h2 className="font-display text-lg font-semibold">
            Switch to a simulated MAN sector benchmark
          </h2>
          <Badge
            variant="outline"
            className="border-warning-border bg-warning-surface font-mono text-[10px] text-warning"
          >
            SIMULATED BENCHMARK
          </Badge>
        </div>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {factories.map((factory) => (
            <Card
              key={factory.id}
              className="border-border bg-card transition-colors hover:border-primary/40"
            >
              <CardContent className="flex flex-col justify-between gap-3 p-4">
                <div>
                  <div className="font-mono text-[10px] text-primary uppercase">
                    {factory.sector}
                  </div>
                  <h3 className="font-display mt-1 text-base font-semibold">
                    {factory.company_name}
                  </h3>
                  <p className="mt-1 line-clamp-2 text-xs text-muted-foreground">
                    {factory.problem_narrative}
                  </p>
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => handleTryBenchmark(factory.id)}
                  className="min-h-[40px] w-fit text-xs"
                >
                  <MaterialIcon name="play_arrow" size={16} />
                  Load into Step 1
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
