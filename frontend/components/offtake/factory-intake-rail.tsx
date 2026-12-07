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
import { useOfftakeStore } from "@/store/useOfftakeStore";
import type { SectorName } from "@/types/offtake";

export function FactoryIntakeRail() {
  const factories = useOfftakeStore((s) => s.factories);
  const selectedPresetId = useOfftakeStore((s) => s.selectedPresetId);
  const form = useOfftakeStore((s) => s.form);
  const isLoading = useOfftakeStore((s) => s.isLoading);
  const selectPreset = useOfftakeStore((s) => s.selectPreset);
  const updateFormField = useOfftakeStore((s) => s.updateFormField);
  const runDiagnostic = useOfftakeStore((s) => s.runDiagnostic);

  const isSimulated = form.data_source === "SIMULATED_BENCHMARK";

  const handleNumberChange = (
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

  return (
    <Card className="border-border bg-card shadow-xs">
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between gap-2">
          <div>
            <CardTitle className="flex items-center gap-1.5 text-sm font-semibold">
              <MaterialIcon name="factory" size={18} className="text-zinc-700" />
              Factory Bottleneck Intake
            </CardTitle>
            <CardDescription className="mt-0.5 text-xs">
              ISO 50001 / RECP utility &amp; scrap baseline
            </CardDescription>
          </div>
          <Badge
            variant="outline"
            className={
              isSimulated
                ? "shrink-0 border-amber-300 bg-amber-50 font-mono text-[10px] font-semibold text-amber-800"
                : "shrink-0 border-emerald-300 bg-emerald-50 font-mono text-[10px] font-semibold text-emerald-800"
            }
          >
            {isSimulated ? "SIMULATED BENCHMARK" : "LIVE FAIR INTAKE"}
          </Badge>
        </div>
      </CardHeader>

      <CardContent className="space-y-4">
        <div className="space-y-1.5">
          <Label htmlFor="preset-select" className="text-xs font-medium">
            MAN Industrial Zone Benchmark Preset
          </Label>
          <Select
            value={selectedPresetId}
            onValueChange={(val) => {
              if (val && val !== "custom-live") {
                void selectPreset(val);
              }
            }}
          >
            <SelectTrigger id="preset-select" className="w-full text-xs">
              <SelectValue placeholder="Select a MAN factory preset" />
            </SelectTrigger>
            <SelectContent>
              {factories.map((factory) => (
                <SelectItem key={factory.id} value={factory.id} className="text-xs">
                  {factory.company_name} ({factory.sector})
                </SelectItem>
              ))}
              {selectedPresetId === "custom-live" && (
                <SelectItem value="custom-live" className="text-xs">
                  Custom Live Plant Input
                </SelectItem>
              )}
            </SelectContent>
          </Select>
        </div>

        <Separator />

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-1">
          <div className="space-y-1.5">
            <Label htmlFor="company-name" className="text-xs font-medium">
              Plant / Company Name
            </Label>
            <Input
              id="company-name"
              value={form.company_name}
              onChange={(e) => updateFormField("company_name", e.target.value)}
              className="h-8 text-xs"
            />
          </div>

          <div className="grid grid-cols-2 gap-2.5">
            <div className="space-y-1.5">
              <Label htmlFor="sector-select" className="text-xs font-medium">
                MAN Sector
              </Label>
              <Select
                value={form.sector}
                onValueChange={(val) => {
                  if (val) updateFormField("sector", val as SectorName);
                }}
              >
                <SelectTrigger id="sector-select" className="w-full text-xs">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {SECTOR_LIST.map((sector) => (
                    <SelectItem key={sector} value={sector} className="text-xs">
                      {sector}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="location-input" className="text-xs font-medium">
                Industrial Zone
              </Label>
              <Input
                id="location-input"
                value={form.location}
                onChange={(e) => updateFormField("location", e.target.value)}
                className="h-8 text-xs"
              />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2.5">
          <div className="space-y-1.5">
            <Label htmlFor="diesel-input" className="text-xs font-medium">
              Monthly Diesel (₦)
            </Label>
            <Input
              id="diesel-input"
              type="number"
              min={0}
              step={100000}
              value={form.monthly_diesel_ngn}
              onChange={(e) => handleNumberChange("monthly_diesel_ngn", e.target.value)}
              className="h-8 font-mono text-xs tabular-nums"
            />
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="grid-input" className="text-xs font-medium">
              Monthly Grid (₦)
            </Label>
            <Input
              id="grid-input"
              type="number"
              min={0}
              step={100000}
              value={form.monthly_grid_ngn}
              onChange={(e) => handleNumberChange("monthly_grid_ngn", e.target.value)}
              className="h-8 font-mono text-xs tabular-nums"
            />
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="output-input" className="text-xs font-medium">
              Output (Tons / Mo)
            </Label>
            <Input
              id="output-input"
              type="number"
              min={1}
              step={5}
              value={form.monthly_output_tons}
              onChange={(e) => handleNumberChange("monthly_output_tons", e.target.value)}
              className="h-8 font-mono text-xs tabular-nums"
            />
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="scrap-input" className="text-xs font-medium">
              Scrap Rate (%)
            </Label>
            <Input
              id="scrap-input"
              type="number"
              min={0}
              max={100}
              step={0.1}
              value={form.scrap_rate_pct}
              onChange={(e) => handleNumberChange("scrap_rate_pct", e.target.value)}
              className="h-8 font-mono text-xs tabular-nums"
            />
          </div>
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="unit-value-input" className="text-xs font-medium">
            Finished Output Value (₦ / Ton)
          </Label>
          <Input
            id="unit-value-input"
            type="number"
            min={1000}
            step={50000}
            value={form.unit_value_ngn}
            onChange={(e) => handleNumberChange("unit_value_ngn", e.target.value)}
            className="h-8 font-mono text-xs tabular-nums"
          />
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="narrative-input" className="text-xs font-medium">
            Shop-Floor Bottleneck Narrative
          </Label>
          <Textarea
            id="narrative-input"
            rows={3}
            value={form.problem_narrative}
            onChange={(e) => updateFormField("problem_narrative", e.target.value)}
            placeholder="Describe thermal drift, compressed air leaks, moisture variance, or tooling rejects..."
            className="resize-none text-xs leading-relaxed"
          />
        </div>
      </CardContent>

      <CardFooter className="border-t border-border bg-muted/30 pt-3">
        <Button
          onClick={() => void runDiagnostic()}
          disabled={isLoading}
          className="w-full bg-emerald-800 text-white hover:bg-emerald-900"
        >
          <MaterialIcon
            name={isLoading ? "sync" : "analytics"}
            size={18}
            className={isLoading ? "animate-spin" : undefined}
          />
          {isLoading ? "Computing RECP Audit..." : "Run RECP Diagnostic & Match R&D"}
        </Button>
      </CardFooter>
    </Card>
  );
}
