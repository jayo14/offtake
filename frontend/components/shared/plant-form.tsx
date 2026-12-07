"use client";

import { useRouter } from "next/navigation";
import { MaterialIcon } from "@/components/material-icon";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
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
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { Textarea } from "@/components/ui/textarea";
import { SECTOR_LIST } from "@/lib/offtakeEngine";
import { cn } from "@/lib/utils";
import { useOfftakeStore } from "@/store/useOfftakeStore";
import type { FactoryChallengeInput, SectorName } from "@/types/offtake";

export function PlantForm() {
  const router = useRouter();
  const factories = useOfftakeStore((s) => s.factories);
  const selectedPresetId = useOfftakeStore((s) => s.selectedPresetId);
  const form = useOfftakeStore((s) => s.form);
  const dirtyFields = useOfftakeStore((s) => s.dirtyFields);
  const hasRunDiagnostic = useOfftakeStore((s) => s.hasRunDiagnostic);
  const isLoading = useOfftakeStore((s) => s.isLoading);
  const errorMessage = useOfftakeStore((s) => s.errorMessage);

  const selectPreset = useOfftakeStore((s) => s.selectPreset);
  const updateFormField = useOfftakeStore((s) => s.updateFormField);
  const resetFormEdits = useOfftakeStore((s) => s.resetFormEdits);
  const runDiagnostic = useOfftakeStore((s) => s.runDiagnostic);

  const isSimulated = form.data_source === "SIMULATED_BENCHMARK";
  const isDirty = (field: keyof FactoryChallengeInput) =>
    hasRunDiagnostic && dirtyFields.includes(field);

  const handleNumber = (
    field:
      | "monthly_diesel_ngn"
      | "monthly_grid_ngn"
      | "monthly_output_tons"
      | "unit_value_ngn"
      | "scrap_rate_pct",
    raw: string
  ) => {
    const parsed = Number.parseFloat(raw);
    updateFormField(field, Number.isFinite(parsed) && parsed >= 0 ? parsed : 0);
  };

  const handleRun = async () => {
    const ok = await runDiagnostic();
    if (ok) {
      router.push("/app/diagnosis");
    }
  };

  return (
    <div className="space-y-4">
      {hasRunDiagnostic && dirtyFields.length > 0 && (
        <Alert className="border-warning-border bg-warning-surface text-foreground">
          <MaterialIcon name="edit_note" size={18} className="text-warning" />
          <div className="flex w-full flex-wrap items-center justify-between gap-3">
            <div>
              <AlertTitle className="text-xs font-semibold">
                You edited {dirtyFields.length} plant field
                {dirtyFields.length > 1 ? "s" : ""}
              </AlertTitle>
              <AlertDescription className="text-xs">
                Your previous diagnosis is still shown until you recalculate.
              </AlertDescription>
            </div>
            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={resetFormEdits}
                className="min-h-[36px] text-xs"
              >
                Discard edits
              </Button>
              <Button
                size="sm"
                onClick={() => void handleRun()}
                disabled={isLoading}
                className="min-h-[36px] bg-primary text-xs text-primary-foreground"
              >
                <MaterialIcon name="refresh" size={16} />
                Recalculate now
              </Button>
            </div>
          </div>
        </Alert>
      )}

      {errorMessage && (
        <Alert variant="destructive">
          <MaterialIcon name="error" size={18} />
          <AlertTitle className="text-xs font-semibold">Check plant figures</AlertTitle>
          <AlertDescription className="text-xs">{errorMessage}</AlertDescription>
        </Alert>
      )}

      <Card className="border-border bg-card shadow-xs">
        <CardHeader className="pb-4">
          <div className="flex flex-wrap items-start justify-between gap-2">
            <div>
              <CardTitle className="font-display text-lg font-semibold">
                Plant utility &amp; scrap profile
              </CardTitle>
              <CardDescription className="text-xs">
                Load a simulated MAN industrial zone benchmark or enter your own monthly figures.
              </CardDescription>
            </div>
            <Badge
              variant="outline"
              className={
                isSimulated
                  ? "border-warning-border bg-warning-surface font-mono text-[10px] font-semibold text-warning"
                  : "border-primary/30 bg-mint-surface font-mono text-[10px] font-semibold text-primary"
              }
            >
              {isSimulated ? "SIMULATED BENCHMARK" : "LIVE PLANT INPUT"}
            </Badge>
          </div>
        </CardHeader>

        <CardContent className="space-y-5">
          {/* Benchmark Preset Selector */}
          <div className="space-y-1.5">
            <Label htmlFor="plant-preset" className="text-xs font-medium">
              Load a simulated MAN benchmark preset
            </Label>
            <Select
              value={selectedPresetId}
              onValueChange={(val) => {
                if (val && val !== "custom-live") {
                  selectPreset(val);
                }
              }}
            >
              <SelectTrigger id="plant-preset" className="min-h-[44px] w-full text-xs">
                <SelectValue placeholder="Choose a simulated benchmark" />
              </SelectTrigger>
              <SelectContent>
                {factories.map((f) => (
                  <SelectItem key={f.id} value={f.id} className="text-xs">
                    {f.company_name} — {f.sector}
                  </SelectItem>
                ))}
                {selectedPresetId === "custom-live" && (
                  <SelectItem value="custom-live" className="text-xs">
                    Custom Live Plant Input
                  </SelectItem>
                )}
              </SelectContent>
            </Select>
            <p className="text-[11px] text-muted-foreground">
              Presets are clearly badged as simulated benchmarks for quick evaluation.
            </p>
          </div>

          <Separator />

          {/* Identity */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div className="space-y-1.5 sm:col-span-1">
              <div className="flex items-center justify-between">
                <Label htmlFor="company_name" className="text-xs font-medium">
                  Company name
                </Label>
                {isDirty("company_name") && (
                  <Badge variant="outline" className="font-mono text-[9px] text-warning">
                    EDITED
                  </Badge>
                )}
              </div>
              <Input
                id="company_name"
                value={form.company_name}
                onChange={(e) => updateFormField("company_name", e.target.value)}
                className={cn(
                  "min-h-[44px] text-sm",
                  isDirty("company_name") && "border-amber-500 ring-1 ring-amber-500/30"
                )}
              />
              <p className="text-[11px] text-muted-foreground">
                Shown on your diagnostic and 30-day pilot contract.
              </p>
            </div>

            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <Label htmlFor="sector" className="text-xs font-medium">
                  MAN Sector
                </Label>
                {isDirty("sector") && (
                  <Badge variant="outline" className="font-mono text-[9px] text-warning">
                    EDITED
                  </Badge>
                )}
              </div>
              <Select
                value={form.sector}
                onValueChange={(val) => {
                  if (val) updateFormField("sector", val as SectorName);
                }}
              >
                <SelectTrigger
                  id="sector"
                  className={cn(
                    "min-h-[44px] w-full text-sm",
                    isDirty("sector") && "border-amber-500 ring-1 ring-amber-500/30"
                  )}
                >
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {SECTOR_LIST.map((s) => (
                    <SelectItem key={s} value={s} className="text-sm">
                      {s}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <p className="text-[11px] text-muted-foreground">
                Sets your ISO 50001 energy &amp; scrap benchmark.
              </p>
            </div>

            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <Label htmlFor="location" className="text-xs font-medium">
                  Industrial zone
                </Label>
                {isDirty("location") && (
                  <Badge variant="outline" className="font-mono text-[9px] text-warning">
                    EDITED
                  </Badge>
                )}
              </div>
              <Input
                id="location"
                value={form.location}
                onChange={(e) => updateFormField("location", e.target.value)}
                className={cn(
                  "min-h-[44px] text-sm",
                  isDirty("location") && "border-amber-500 ring-1 ring-amber-500/30"
                )}
              />
              <p className="text-[11px] text-muted-foreground">
                E.g. Ikorodu, Ikeja (Oba Akran), or Agbara.
              </p>
            </div>
          </div>

          {/* Numeric Inputs */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <Label htmlFor="monthly_diesel_ngn" className="text-xs font-medium">
                  Monthly diesel spend (₦)
                </Label>
                {isDirty("monthly_diesel_ngn") && (
                  <Badge variant="outline" className="font-mono text-[9px] text-warning">
                    EDITED
                  </Badge>
                )}
              </div>
              <Input
                id="monthly_diesel_ngn"
                type="number"
                min={0}
                step={100000}
                value={form.monthly_diesel_ngn}
                onChange={(e) => handleNumber("monthly_diesel_ngn", e.target.value)}
                className={cn(
                  "min-h-[44px] font-mono text-sm tabular-nums",
                  isDirty("monthly_diesel_ngn") &&
                    "border-amber-500 ring-1 ring-amber-500/30"
                )}
              />
              <p className="text-[11px] text-muted-foreground">
                Total monthly spend on captive diesel generators.
              </p>
            </div>

            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <Label htmlFor="monthly_grid_ngn" className="text-xs font-medium">
                  Monthly grid electricity (₦)
                </Label>
                {isDirty("monthly_grid_ngn") && (
                  <Badge variant="outline" className="font-mono text-[9px] text-warning">
                    EDITED
                  </Badge>
                )}
              </div>
              <Input
                id="monthly_grid_ngn"
                type="number"
                min={0}
                step={100000}
                value={form.monthly_grid_ngn}
                onChange={(e) => handleNumber("monthly_grid_ngn", e.target.value)}
                className={cn(
                  "min-h-[44px] font-mono text-sm tabular-nums",
                  isDirty("monthly_grid_ngn") &&
                    "border-amber-500 ring-1 ring-amber-500/30"
                )}
              />
              <p className="text-[11px] text-muted-foreground">
                Monthly DisCo / IPP grid power bill.
              </p>
            </div>

            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <Label htmlFor="monthly_output_tons" className="text-xs font-medium">
                  Monthly output (tons)
                </Label>
                {isDirty("monthly_output_tons") && (
                  <Badge variant="outline" className="font-mono text-[9px] text-warning">
                    EDITED
                  </Badge>
                )}
              </div>
              <Input
                id="monthly_output_tons"
                type="number"
                min={1}
                step={5}
                value={form.monthly_output_tons}
                onChange={(e) => handleNumber("monthly_output_tons", e.target.value)}
                className={cn(
                  "min-h-[44px] font-mono text-sm tabular-nums",
                  isDirty("monthly_output_tons") &&
                    "border-amber-500 ring-1 ring-amber-500/30"
                )}
              />
              <p className="text-[11px] text-muted-foreground">
                Used to compute specific energy cost per ton (₦/t).
              </p>
            </div>

            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <Label htmlFor="scrap_rate_pct" className="text-xs font-medium">
                  Scrap / reject rate (%)
                </Label>
                {isDirty("scrap_rate_pct") && (
                  <Badge variant="outline" className="font-mono text-[9px] text-warning">
                    EDITED
                  </Badge>
                )}
              </div>
              <Input
                id="scrap_rate_pct"
                type="number"
                min={0}
                max={100}
                step={0.1}
                value={form.scrap_rate_pct}
                onChange={(e) => handleNumber("scrap_rate_pct", e.target.value)}
                className={cn(
                  "min-h-[44px] font-mono text-sm tabular-nums",
                  isDirty("scrap_rate_pct") &&
                    "border-amber-500 ring-1 ring-amber-500/30"
                )}
              />
              <p className="text-[11px] text-muted-foreground">
                Percentage of raw material or batch output lost to defects.
              </p>
            </div>
          </div>

          <div className="space-y-1.5">
            <div className="flex items-center justify-between">
              <Label htmlFor="unit_value_ngn" className="text-xs font-medium">
                Finished output value (₦ / ton)
              </Label>
              {isDirty("unit_value_ngn") && (
                <Badge variant="outline" className="font-mono text-[9px] text-warning">
                  EDITED
                </Badge>
              )}
            </div>
            <Input
              id="unit_value_ngn"
              type="number"
              min={1000}
              step={50000}
              value={form.unit_value_ngn}
              onChange={(e) => handleNumber("unit_value_ngn", e.target.value)}
              className={cn(
                "min-h-[44px] font-mono text-sm tabular-nums",
                isDirty("unit_value_ngn") && "border-amber-500 ring-1 ring-amber-500/30"
              )}
            />
            <p className="text-[11px] text-muted-foreground">
              Average ex-factory selling value per ton of finished goods.
            </p>
          </div>

          <div className="space-y-1.5">
            <div className="flex items-center justify-between">
              <Label htmlFor="problem_narrative" className="text-xs font-medium">
                Shop-floor bottleneck description
              </Label>
              {isDirty("problem_narrative") && (
                <Badge variant="outline" className="font-mono text-[9px] text-warning">
                  EDITED
                </Badge>
              )}
            </div>
            <Textarea
              id="problem_narrative"
              rows={3}
              value={form.problem_narrative}
              onChange={(e) => updateFormField("problem_narrative", e.target.value)}
              className={cn(
                "text-sm leading-relaxed",
                isDirty("problem_narrative") &&
                  "border-amber-500 ring-1 ring-amber-500/30"
              )}
            />
            <p className="text-[11px] text-muted-foreground">
              Used only to extract engineering tags (e.g. thermal, extruder, dryer, compressor).
            </p>
          </div>
        </CardContent>

        <CardFooter className="flex flex-wrap items-center justify-between gap-3 border-t border-border bg-surface-alt/60 pt-4">
          <span className="text-xs text-muted-foreground">
            100% deterministic math · works online or offline
          </span>
          <Button
            onClick={() => void handleRun()}
            disabled={isLoading}
            className="min-h-[44px] bg-primary px-6 text-primary-foreground hover:bg-primary/90"
          >
            <MaterialIcon
              name={isLoading ? "sync" : "analytics"}
              size={18}
              className={isLoading ? "animate-spin" : undefined}
            />
            {isLoading
              ? "Calculating..."
              : hasRunDiagnostic && dirtyFields.length > 0
                ? "Recalculate & View Losses"
                : "Run RECP Diagnostic"}
          </Button>
        </CardFooter>
      </Card>
    </div>
  );
}
