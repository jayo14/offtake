"use client";

import { MaterialIcon } from "@/components/material-icon";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { formatNaira } from "@/lib/offtakeEngine";
import { useOfftakeStore } from "@/store/useOfftakeStore";
import type { FundingScheme } from "@/types/offtake";

export function ContractPacketRail() {
  const matches = useOfftakeStore((s) => s.matches);
  const selectedMatchId = useOfftakeStore((s) => s.selectedMatchId);
  const fundingScheme = useOfftakeStore((s) => s.fundingScheme);
  const setFundingScheme = useOfftakeStore((s) => s.setFundingScheme);
  const setDossierPreviewOpen = useOfftakeStore((s) => s.setDossierPreviewOpen);

  const selectedMatch =
    matches.find((m) => m.prototype.id === selectedMatchId) ?? matches[0] ?? null;

  if (!selectedMatch) {
    return (
      <Card className="border-border bg-card shadow-xs">
        <CardHeader>
          <CardTitle className="flex items-center gap-1.5 text-sm font-semibold">
            <MaterialIcon name="assignment" size={18} />
            Offtake Contract &amp; Grant Packet
          </CardTitle>
          <CardDescription className="text-xs">
            Run a diagnostic with eligible prototypes to generate a 30-day pilot SoW.
          </CardDescription>
        </CardHeader>
      </Card>
    );
  }

  const totalBudget = selectedMatch.prototype.pilot_cost_ngn;
  const monthlySavings = selectedMatch.projected_annual_savings_ngn / 12.0;

  let grantOrLoanShare = 0;
  let factoryCopay = totalBudget;
  let schemeLabel = "100% Factory Direct";

  if (fundingScheme === "LASRIC_50_50") {
    grantOrLoanShare = totalBudget * 0.5;
    factoryCopay = totalBudget * 0.5;
    schemeLabel = "50% LASRIC Seed Grant";
  } else if (fundingScheme === "SAIL_6PCT_MSME") {
    grantOrLoanShare = totalBudget * 0.7;
    factoryCopay = totalBudget * 0.3;
    schemeLabel = "70% SAIL 6% MSME Loan";
  }

  const netPaybackMonths =
    monthlySavings > 0 ? factoryCopay / monthlySavings : 99.0;

  return (
    <Card className="border-border bg-card shadow-xs">
      <CardHeader className="pb-3">
        <CardTitle className="flex items-center gap-1.5 text-sm font-semibold">
          <MaterialIcon name="description" size={18} className="text-zinc-800" />
          Offtake Contract &amp; Grant Packet
        </CardTitle>
        <CardDescription className="text-xs">
          30-Day Shop-Floor Pilot Scope of Work
        </CardDescription>
      </CardHeader>

      <CardContent className="space-y-4">
        <div className="rounded-lg border border-border bg-muted/30 p-3">
          <div className="flex items-center justify-between gap-2">
            <Badge variant="secondary" className="font-mono text-[10px]">
              SELECTED MATCH
            </Badge>
            <span className="font-mono text-xs font-semibold text-emerald-800">
              Fit {selectedMatch.fit_score.toFixed(1)}/98
            </span>
          </div>
          <h4 className="mt-1.5 text-xs font-semibold leading-snug text-foreground">
            {selectedMatch.prototype.title}
          </h4>
          <p className="mt-1 text-[11px] text-muted-foreground">
            {selectedMatch.prototype.lead_researcher}
          </p>
        </div>

        <div className="space-y-2">
          <span className="text-xs font-medium text-foreground">
            Co-Funding &amp; Credit Structure
          </span>
          <Tabs
            value={fundingScheme}
            onValueChange={(val) => setFundingScheme(val as FundingScheme)}
          >
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="LASRIC_50_50" className="text-[11px]">
                LASRIC 50/50
              </TabsTrigger>
              <TabsTrigger value="SAIL_6PCT_MSME" className="text-[11px]">
                SAIL 6%
              </TabsTrigger>
              <TabsTrigger value="SELF_FUNDED" className="text-[11px]">
                Direct
              </TabsTrigger>
            </TabsList>
          </Tabs>

          <div className="space-y-2 rounded-lg border border-border p-3 text-xs">
            <div className="flex items-center justify-between">
              <span className="text-muted-foreground">30-Day Pilot Budget</span>
              <span className="font-mono font-medium tabular-nums">
                {formatNaira(totalBudget)}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-muted-foreground">{schemeLabel}</span>
              <span className="font-mono font-medium text-emerald-800 tabular-nums">
                -{formatNaira(grantOrLoanShare)}
              </span>
            </div>
            <Separator />
            <div className="flex items-center justify-between font-semibold">
              <span>Net Factory Co-Pay</span>
              <span className="font-mono tabular-nums">{formatNaira(factoryCopay)}</span>
            </div>
            <div className="flex items-center justify-between text-[11px]">
              <span className="text-muted-foreground">Net Factory Payback</span>
              <span className="font-mono font-bold text-emerald-800 tabular-nums">
                {netPaybackMonths.toFixed(1)} months
              </span>
            </div>
          </div>
        </div>

        <div className="space-y-2">
          <span className="text-xs font-medium text-foreground">
            30-Day Validation Milestones
          </span>
          <div className="space-y-2 text-[11px]">
            <div className="flex items-start gap-2 rounded-md border border-border/70 bg-muted/20 p-2">
              <MaterialIcon name="looks_one" size={16} className="mt-0.5 text-zinc-700" />
              <div>
                <div className="font-semibold text-foreground">
                  Week 1: Baseline &amp; Mutual NDA
                </div>
                <div className="text-muted-foreground">
                  Sign Sept 2026 MAN–LASUSTECH MoU NDA &amp; log pre-retrofit meter readings.
                </div>
              </div>
            </div>
            <div className="flex items-start gap-2 rounded-md border border-border/70 bg-muted/20 p-2">
              <MaterialIcon name="looks_two" size={16} className="mt-0.5 text-zinc-700" />
              <div>
                <div className="font-semibold text-foreground">
                  Week 2: Non-Disruptive Install
                </div>
                <div className="text-muted-foreground">
                  Clamp-on / parallel retrofit installation during scheduled shift changeover.
                </div>
              </div>
            </div>
            <div className="flex items-start gap-2 rounded-md border border-border/70 bg-muted/20 p-2">
              <MaterialIcon name="looks_3" size={16} className="mt-0.5 text-zinc-700" />
              <div>
                <div className="font-semibold text-foreground">
                  Weeks 3–4: KPI Audit &amp; Scale-Up
                </div>
                <div className="text-muted-foreground">
                  Verify kWh/diesel &amp; scrap delta; trigger full commercial offtake.
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="rounded-md border border-zinc-200 bg-zinc-50 p-2.5 text-[11px] text-zinc-700">
          <div className="flex items-center gap-1.5 font-semibold text-zinc-900">
            <MaterialIcon name="lock" size={14} />
            MoU NDA &amp; IP Protection
          </div>
          <p className="mt-1 leading-relaxed">
            Plant process data remains strictly confidential; background IP stays with LASUSTECH
            while plant-specific integration rights transfer upon commercial scale-up.
          </p>
        </div>
      </CardContent>

      <CardFooter className="border-t border-border bg-muted/30 pt-3">
        <Button
          onClick={() => setDossierPreviewOpen(true)}
          className="w-full bg-zinc-950 text-white hover:bg-zinc-800"
        >
          <MaterialIcon name="print" size={18} />
          Export 30-Day Pilot SoW &amp; LASRIC PDF
        </Button>
      </CardFooter>
    </Card>
  );
}
