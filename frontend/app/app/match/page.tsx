"use client";

import Link from "next/link";
import { MaterialIcon } from "@/components/material-icon";
import { MatchCard } from "@/components/shared/match-card";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useOfftakeStore } from "@/store/useOfftakeStore";

export default function MatchPage() {
  const hasRunDiagnostic = useOfftakeStore((s) => s.hasRunDiagnostic);
  const activeChallenge = useOfftakeStore((s) => s.activeChallenge);
  const matches = useOfftakeStore((s) => s.matches);
  const selectedMatchId = useOfftakeStore((s) => s.selectedMatchId);
  const selectMatch = useOfftakeStore((s) => s.selectMatch);

  if (!hasRunDiagnostic) {
    return (
      <Card className="border-border bg-card shadow-xs">
        <CardHeader>
          <CardTitle className="font-display text-xl">
            Run a diagnostic to see matched solutions
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <p className="text-sm text-muted-foreground">
            Offtake ranks ethics-cleared LASUSTECH prototypes by fit and payback
            speed once your plant&apos;s utility and scrap profile is analyzed.
          </p>
          <Button
            render={<Link href="/app/plant" />}
            className="min-h-[44px] bg-primary text-primary-foreground"
          >
            <MaterialIcon name="factory" size={18} />
            Go to Your Plant
          </Button>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-5">
      <div>
        <div className="font-mono text-xs tracking-wider text-primary uppercase">
          Step 3 · Pick a Solution
        </div>
        <h1 className="font-display mt-1 text-2xl font-semibold tracking-tight sm:text-3xl">
          Ranked prototypes for{" "}
          <span className="font-serif-accent text-primary">
            {activeChallenge.company_name}
          </span>
        </h1>
        <p className="mt-1 text-xs text-muted-foreground">
          Only prototypes passing the Commercial Readiness Gate (TRL ≥ 4 and
          LASUSTECH Research Ethics cleared) appear here.
        </p>
      </div>

      {matches.length === 0 ? (
        <Alert>
          <MaterialIcon name="info" size={18} />
          <AlertTitle className="text-xs font-semibold">
            No eligible prototypes matched
          </AlertTitle>
          <AlertDescription className="text-xs">
            Visit the Prototype Registry to onboard a TRL ≥ 4 ethics-cleared prototype.
          </AlertDescription>
        </Alert>
      ) : (
        <div className="space-y-3">
          {matches.map((match, idx) => (
            <MatchCard
              key={match.prototype.id}
              match={match}
              rank={idx + 1}
              selected={match.prototype.id === selectedMatchId}
              onSelect={() => selectMatch(match.prototype.id)}
            />
          ))}
        </div>
      )}
    </div>
  );
}
