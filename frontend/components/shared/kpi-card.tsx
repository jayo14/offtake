import { MaterialIcon } from "@/components/material-icon";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";

interface KpiCardProps {
  label: string;
  value: string;
  caption: string;
  icon: string;
  highlight?: boolean;
}

export function KpiCard({
  label,
  value,
  caption,
  icon,
  highlight = false,
}: KpiCardProps) {
  return (
    <Card
      className={cn(
        "border shadow-xs",
        highlight
          ? "border-primary/30 bg-mint-surface text-foreground"
          : "border-border bg-card"
      )}
    >
      <CardContent className="p-4">
        <div className="flex items-center justify-between gap-2">
          <span className="font-mono text-[11px] font-medium tracking-wide text-muted-foreground uppercase">
            {label}
          </span>
          <MaterialIcon
            name={icon}
            size={18}
            className={highlight ? "text-primary" : "text-muted-foreground"}
          />
        </div>
        <div
          className={cn(
            "mt-2 font-mono text-2xl font-bold tracking-tight tabular-nums sm:text-3xl",
            highlight ? "text-primary" : "text-foreground"
          )}
        >
          {value}
        </div>
        <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
          {caption}
        </p>
      </CardContent>
    </Card>
  );
}
