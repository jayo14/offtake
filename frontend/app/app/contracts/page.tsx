"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { MaterialIcon } from "@/components/material-icon";
import { ContractListRow } from "@/components/shared/contract-list-row";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useOfftakeStore } from "@/store/useOfftakeStore";

export default function ContractsListPage() {
  const router = useRouter();
  const contracts = useOfftakeStore((s) => s.contracts);
  const selectMatch = useOfftakeStore((s) => s.selectMatch);
  const setFundingScheme = useOfftakeStore((s) => s.setFundingScheme);

  return (
    <div className="space-y-5">
      <div>
        <div className="font-mono text-xs tracking-wider text-primary uppercase">
          30-Day Pilot Dossiers
        </div>
        <h1 className="font-display mt-1 text-2xl font-semibold tracking-tight sm:text-3xl">
          Pilot <span className="font-serif-accent text-primary">contracts</span>
        </h1>
        <p className="mt-1 text-xs text-muted-foreground">
          Dossiers saved or exported to PDF during this session. Status updates only
          when you save a draft or export an A4 PDF.
        </p>
      </div>

      {contracts.length === 0 ? (
        <Card className="border-border bg-card shadow-xs">
          <CardHeader>
            <CardTitle className="font-display text-lg">
              No pilot contracts generated yet
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-sm text-muted-foreground">
              Once you run a diagnostic, pick a solution, and save or print a
              30-day Pilot Scope of Work, it will appear here with its real status.
            </p>
            <Button
              render={<Link href="/app/plant" />}
              className="min-h-[44px] bg-primary text-primary-foreground"
            >
              <MaterialIcon name="factory" size={18} />
              Start a plant diagnostic
            </Button>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-3">
          {contracts.map((contract) => (
            <ContractListRow
              key={contract.id}
              contract={contract}
              onOpen={() => {
                selectMatch(contract.prototype_id);
                setFundingScheme(contract.funding_scheme);
                router.push("/app/contract");
              }}
            />
          ))}
        </div>
      )}
    </div>
  );
}
