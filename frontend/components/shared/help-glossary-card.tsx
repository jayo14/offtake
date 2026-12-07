import { MaterialIcon } from "@/components/material-icon";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface HelpGlossaryCardProps {
  term: string;
  plainMeaning: string;
  icon: string;
}

export function HelpGlossaryCard({
  term,
  plainMeaning,
  icon,
}: HelpGlossaryCardProps) {
  return (
    <Card className="border-border bg-card shadow-xs">
      <CardHeader className="pb-2">
        <CardTitle className="flex items-center gap-2 text-sm font-semibold">
          <MaterialIcon name={icon} size={18} className="text-primary" />
          <span>{term}</span>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-xs leading-relaxed text-muted-foreground">
          {plainMeaning}
        </p>
      </CardContent>
    </Card>
  );
}
