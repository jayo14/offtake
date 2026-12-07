import { MaterialIcon } from "@/components/material-icon";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { formatNaira } from "@/lib/offtakeEngine";
import type { PilotContractRecord } from "@/types/offtake";

interface ContractListRowProps {
  contract: PilotContractRecord;
  onOpen: () => void;
}

export function ContractListRow({ contract, onOpen }: ContractListRowProps) {
  const isExported = contract.status === "EXPORTED_PDF";

  return (
    <Card className="border-border bg-card shadow-xs">
      <CardContent className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="space-y-1">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="font-mono text-xs font-semibold text-foreground">
              {contract.dossier_ref}
            </span>
            <Badge
              variant="outline"
              className={
                isExported
                  ? "border-primary/30 bg-mint-surface font-mono text-[10px] font-semibold text-primary"
                  : "font-mono text-[10px] text-muted-foreground"
              }
            >
              {isExported ? "EXPORTED PDF" : "DRAFT"}
            </Badge>
            <Badge
              variant="outline"
              className={
                contract.data_source === "SIMULATED_BENCHMARK"
                  ? "border-warning-border bg-warning-surface font-mono text-[10px] text-warning"
                  : "border-primary/30 bg-mint-surface font-mono text-[10px] text-primary"
              }
            >
              {contract.data_source === "SIMULATED_BENCHMARK"
                ? "SIMULATED BENCHMARK"
                : "LIVE INTAKE"}
            </Badge>
          </div>
          <div className="font-display text-base font-semibold">
            {contract.prototype_title}
          </div>
          <div className="text-xs text-muted-foreground">
            {contract.company_name} · {contract.sector}
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-4">
          <div className="font-mono text-xs sm:text-right tabular-nums">
            <div className="font-bold text-foreground">
              {formatNaira(contract.factory_copay_ngn)} co-pay
            </div>
            <div className="text-[11px] text-muted-foreground">
              {contract.net_payback_months.toFixed(1)} mo payback
            </div>
          </div>

          <Button
            variant="outline"
            size="sm"
            onClick={onOpen}
            className="min-h-[44px]"
          >
            <MaterialIcon name="description" size={16} />
            Open dossier
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
