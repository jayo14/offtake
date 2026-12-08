"use client";

import { useState } from "react";
import Link from "next/link";
import { MaterialIcon } from "@/components/material-icon";
import { ContractPreview } from "@/components/shared/contract-preview";
import { FundingOptionCard } from "@/components/shared/funding-option-card";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Separator } from "@/components/ui/separator";
import { formatNaira } from "@/lib/offtakeEngine";
import {
  computeFundingBreakdown,
  useOfftakeStore,
} from "@/store/useOfftakeStore";

export default function ContractPage() {
  const hasRunDiagnostic = useOfftakeStore((s) => s.hasRunDiagnostic);
  const activeChallenge = useOfftakeStore((s) => s.activeChallenge);
  const diagnostic = useOfftakeStore((s) => s.diagnostic);
  const matches = useOfftakeStore((s) => s.matches);
  const selectedMatchId = useOfftakeStore((s) => s.selectedMatchId);
  const fundingScheme = useOfftakeStore((s) => s.fundingScheme);
  const setFundingScheme = useOfftakeStore((s) => s.setFundingScheme);
  const saveDraftContract = useOfftakeStore((s) => s.saveDraftContract);
  const markContractExported = useOfftakeStore((s) => s.markContractExported);
  const [savedNotice, setSavedNotice] = useState<string | null>(null);
  const [docModalOpen, setDocModalOpen] = useState(false);

  const selectedMatch =
    matches.find((m) => m.prototype.id === selectedMatchId) ?? matches[0] ?? null;

  if (!hasRunDiagnostic || !selectedMatch) {
    return (
      <Card className="border-border bg-card shadow-xs">
        <CardHeader>
          <CardTitle className="font-display text-xl">
            Pick a matched solution first
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <p className="text-sm text-muted-foreground">
            Run a plant diagnostic and select a prototype match to generate your
            30-day Pilot Scope of Work and co-funding schedule.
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

  const totalBudget = selectedMatch.prototype.pilot_cost_ngn;
  const annualSavings = selectedMatch.projected_annual_savings_ngn;
  const lasric = computeFundingBreakdown(totalBudget, annualSavings, "LASRIC_50_50");
  const sail = computeFundingBreakdown(totalBudget, annualSavings, "SAIL_6PCT_MSME");
  const direct = computeFundingBreakdown(totalBudget, annualSavings, "SELF_FUNDED");
  const activeBreakdown = computeFundingBreakdown(
    totalBudget,
    annualSavings,
    fundingScheme
  );

  const handleSaveDraft = () => {
    const saved = saveDraftContract();
    if (saved) {
      setSavedNotice(saved.dossier_ref);
    }
  };

  const handlePrint = () => {
    markContractExported();
    window.print();
  };

  return (
    <>
      <div className="no-print space-y-6">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <div className="font-mono text-xs tracking-wider text-primary uppercase">
              Step 4 · Sign the Pilot
            </div>
            <h1 className="font-display mt-1 text-2xl font-semibold tracking-tight sm:text-3xl">
              Structure funding &amp;{" "}
              <span className="font-serif-accent text-primary">export</span> your
              contract
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <Button
              variant="outline"
              onClick={() => setDocModalOpen(true)}
              className="min-h-[44px]"
            >
              <MaterialIcon name="description" size={18} />
              Open A4 Document
            </Button>
            <Button
              variant="outline"
              onClick={handleSaveDraft}
              className="min-h-[44px]"
            >
              <MaterialIcon name="bookmark_add" size={18} />
              {savedNotice ? `Saved (${savedNotice})` : "Save draft"}
            </Button>
            {savedNotice && (
              <Button
                variant="ghost"
                render={<Link href="/app/contracts" />}
                className="min-h-[44px] text-xs text-primary"
              >
                View ledger
                <MaterialIcon name="arrow_forward" size={16} />
              </Button>
            )}
            <Button
              onClick={handlePrint}
              className="min-h-[44px] bg-primary text-primary-foreground hover:bg-primary/90"
            >
              <MaterialIcon name="print" size={18} />
              Print / Save A4 PDF
            </Button>
          </div>
        </div>

        {/* Funding Radio Cards + Cost Summary */}
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
          <div
            role="radiogroup"
            aria-label="Co-funding options"
            className="space-y-2.5 lg:col-span-7"
          >
            <FundingOptionCard
              scheme="LASRIC_50_50"
              title="LASRIC 50/50 Co-Funding"
              subtitle="50% Lagos State innovation seed grant, 50% factory co-pay"
              grantShare={lasric.grantOrLoanShare}
              factoryCopay={lasric.factoryCopay}
              netPaybackMonths={lasric.netPaybackMonths}
              selected={fundingScheme === "LASRIC_50_50"}
              onSelect={() => setFundingScheme("LASRIC_50_50")}
            />
            <FundingOptionCard
              scheme="SAIL_6PCT_MSME"
              title="SAIL 6% MSME Concessional Loan"
              subtitle="70% concessional facility at 6% p.a., 30% factory equity"
              grantShare={sail.grantOrLoanShare}
              factoryCopay={sail.factoryCopay}
              netPaybackMonths={sail.netPaybackMonths}
              selected={fundingScheme === "SAIL_6PCT_MSME"}
              onSelect={() => setFundingScheme("SAIL_6PCT_MSME")}
            />
            <FundingOptionCard
              scheme="SELF_FUNDED"
              title="Direct Factory-Funded Pilot"
              subtitle="100% funded by plant operating budget for fastest start"
              grantShare={direct.grantOrLoanShare}
              factoryCopay={direct.factoryCopay}
              netPaybackMonths={direct.netPaybackMonths}
              selected={fundingScheme === "SELF_FUNDED"}
              onSelect={() => setFundingScheme("SELF_FUNDED")}
            />
          </div>

          <Card className="border-border bg-card shadow-xs lg:col-span-5">
            <CardHeader className="pb-2">
              <CardTitle className="font-display text-base font-semibold">
                Cost summary
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 text-sm">
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">Pilot cost</span>
                <span className="font-mono font-semibold tabular-nums">
                  {formatNaira(activeBreakdown.totalBudget)}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">Grant / credit</span>
                <span className="font-mono font-semibold text-primary tabular-nums">
                  -{formatNaira(activeBreakdown.grantOrLoanShare)}
                </span>
              </div>
              <Separator />
              <div className="flex items-center justify-between text-base font-bold">
                <span>You pay</span>
                <span className="font-mono tabular-nums">
                  {formatNaira(activeBreakdown.factoryCopay)}
                </span>
              </div>
              <div className="rounded-lg bg-mint-surface p-3 font-mono text-xs text-primary tabular-nums">
                Net payback: {activeBreakdown.netPaybackMonths.toFixed(1)} months
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Desk-Mat Framed A4 Document Preview */}
        <div className="rounded-2xl border border-border bg-zinc-200/70 p-3 sm:p-6 dark:bg-zinc-900/70">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2 px-1">
            <span className="font-mono text-[11px] font-medium text-muted-foreground">
              A4 EXECUTION DOCUMENT PREVIEW · READY FOR WET-INK SIGN-OFF
            </span>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setDocModalOpen(true)}
              className="h-8 bg-card text-xs"
            >
              <MaterialIcon name="description" size={14} />
              Expand full document
            </Button>
          </div>
          <ContractPreview
            challenge={activeChallenge}
            diagnostic={diagnostic}
            match={selectedMatch}
            fundingScheme={fundingScheme}
          />
        </div>
      </div>

      {/* Full-Screen A4 Document Viewer Dialog */}
      <Dialog open={docModalOpen} onOpenChange={setDocModalOpen}>
        <DialogContent className="no-print max-h-[92vh] overflow-y-auto bg-zinc-200 p-4 sm:max-w-4xl sm:p-6 dark:bg-zinc-900">
          <DialogHeader className="flex flex-row flex-wrap items-center justify-between gap-3 rounded-xl border border-border bg-card px-4 py-3">
            <div>
              <DialogTitle className="font-display text-base font-semibold">
                30-Day Pilot Scope of Work — Document Viewer
              </DialogTitle>
              <DialogDescription className="font-mono text-[11px]">
                REF: OT-2026-{selectedMatch.prototype.id.slice(-6).toUpperCase()} ·{" "}
                {activeChallenge.company_name}
              </DialogDescription>
            </div>
            <div className="flex items-center gap-2 pr-6">
              <Button
                variant="outline"
                size="sm"
                onClick={handleSaveDraft}
                className="min-h-[38px] text-xs"
              >
                <MaterialIcon name="bookmark_add" size={15} />
                {savedNotice ? `Saved` : "Save draft"}
              </Button>
              <Button
                size="sm"
                onClick={handlePrint}
                className="min-h-[38px] bg-primary text-xs text-primary-foreground hover:bg-primary/90"
              >
                <MaterialIcon name="print" size={15} />
                Print / Save A4 PDF
              </Button>
            </div>
          </DialogHeader>

          <div className="pt-2">
            <ContractPreview
              challenge={activeChallenge}
              diagnostic={diagnostic}
              match={selectedMatch}
              fundingScheme={fundingScheme}
            />
          </div>
        </DialogContent>
      </Dialog>

      {/* Print-Only A4 Sheet */}
      <div className="print-only hidden">
        <ContractPreview
          challenge={activeChallenge}
          diagnostic={diagnostic}
          match={selectedMatch}
          fundingScheme={fundingScheme}
        />
      </div>
    </>
  );
}
