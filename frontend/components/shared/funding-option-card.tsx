import { MaterialIcon } from "@/components/material-icon";
import { Card, CardContent } from "@/components/ui/card";
import { formatNaira } from "@/lib/offtakeEngine";
import { cn } from "@/lib/utils";
import type { FundingScheme } from "@/types/offtake";

interface FundingOptionCardProps {
  scheme: FundingScheme;
  title: string;
  subtitle: string;
  grantShare: number;
  factoryCopay: number;
  netPaybackMonths: number;
  selected: boolean;
  onSelect: () => void;
}

export function FundingOptionCard({
  title,
  subtitle,
  grantShare,
  factoryCopay,
  netPaybackMonths,
  selected,
  onSelect,
}: FundingOptionCardProps) {
  return (
    <button
      type="button"
      role="radio"
      aria-checked={selected}
      onClick={onSelect}
      className="w-full text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-2xl"
    >
      <Card
        className={cn(
          "transition-all",
          selected
            ? "border-primary bg-mint-surface/60 ring-2 ring-primary/30"
            : "border-border bg-card hover:border-primary/40"
        )}
      >
        <CardContent className="flex items-start justify-between gap-3 p-4">
          <div className="flex items-start gap-3">
            <MaterialIcon
              name={selected ? "radio_button_checked" : "radio_button_unchecked"}
              size={20}
              className={selected ? "mt-0.5 text-primary" : "mt-0.5 text-muted-foreground"}
            />
            <div>
              <div className="text-sm font-semibold text-foreground">{title}</div>
              <div className="text-xs text-muted-foreground">{subtitle}</div>
              {grantShare > 0 && (
                <div className="mt-1 font-mono text-[11px] text-primary tabular-nums">
                  Covers {formatNaira(grantShare)}
                </div>
              )}
            </div>
          </div>

          <div className="text-right font-mono tabular-nums">
            <div className="text-sm font-bold text-foreground">
              {formatNaira(factoryCopay)}
            </div>
            <div className="text-[11px] text-muted-foreground">
              you pay · {netPaybackMonths.toFixed(1)} mo
            </div>
          </div>
        </CardContent>
      </Card>
    </button>
  );
}
