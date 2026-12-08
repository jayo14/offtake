"use client";

import { useState } from "react";
import { MaterialIcon } from "@/components/material-icon";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { SECTOR_LIST } from "@/lib/offtakeEngine";
import { getSectorSchematicSvg, isSvgDataUri } from "@/lib/prototypeVisuals";
import { cn } from "@/lib/utils";
import { useOfftakeStore } from "@/store/useOfftakeStore";
import type { SectorName } from "@/types/offtake";

async function compressImageToDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error("Failed to read image file."));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error("Invalid image format."));
      img.onload = () => {
        const maxWidth = 640;
        const scale = img.width > maxWidth ? maxWidth / img.width : 1;
        const width = Math.max(1, Math.round(img.width * scale));
        const height = Math.max(1, Math.round(img.height * scale));
        const canvas = document.createElement("canvas");
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext("2d");
        if (!ctx) {
          reject(new Error("Canvas not supported."));
          return;
        }
        ctx.drawImage(img, 0, 0, width, height);
        resolve(canvas.toDataURL("image/jpeg", 0.75));
      };
      img.src = String(reader.result);
    };
    reader.readAsDataURL(file);
  });
}

export function PrototypeIntakeModal() {
  const open = useOfftakeStore((s) => s.intakeModalOpen);
  const setOpen = useOfftakeStore((s) => s.setIntakeModalOpen);
  const onboardPrototype = useOfftakeStore((s) => s.onboardPrototype);
  const isLoading = useOfftakeStore((s) => s.isLoading);

  const [title, setTitle] = useState("");
  const [department, setDepartment] = useState(
    "Mechanical & Mechatronics Engineering, LASUSTECH"
  );
  const [leadResearcher, setLeadResearcher] = useState("");
  const [trlLevel, setTrlLevel] = useState<number>(5);
  const [ethicsCleared, setEthicsCleared] = useState<boolean>(true);
  const [sectors, setSectors] = useState<SectorName[]>(["Plastics & Packaging"]);
  const [pilotCost, setPilotCost] = useState<number>(2_900_000);
  const [energyGainPct, setEnergyGainPct] = useState<number>(38);
  const [scrapReductionPct, setScrapReductionPct] = useState<number>(40);
  const [showImpactTuning, setShowImpactTuning] = useState(false);
  const [summary, setSummary] = useState("");
  const [imageDataUrl, setImageDataUrl] = useState<string | null>(null);
  const [uploadedFileName, setUploadedFileName] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const gateReady = ethicsCleared && trlLevel >= 4;

  const toggleSector = (sector: SectorName) => {
    setSectors((prev) =>
      prev.includes(sector)
        ? prev.length > 1
          ? prev.filter((s) => s !== sector)
          : prev
        : [...prev, sector]
    );
  };

  const handleImageChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setError(null);
    try {
      const compressed = await compressImageToDataUrl(file);
      setImageDataUrl(compressed);
      setUploadedFileName(file.name);
    } catch {
      setError("Could not process image. Please choose a valid JPG or PNG.");
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (title.trim().length < 3) {
      setError("Prototype title must be at least 3 characters.");
      return;
    }
    if (leadResearcher.trim().length < 2) {
      setError("Lead researcher name is required.");
      return;
    }
    if (summary.trim().length < 10) {
      setError("Technical abstract must be at least 10 characters.");
      return;
    }

    await onboardPrototype({
      title: title.trim(),
      department: department.trim(),
      lead_researcher: leadResearcher.trim(),
      trl_level: trlLevel,
      ethics_cleared: ethicsCleared,
      sectors,
      summary: summary.trim(),
      energy_gain_ratio: Math.min(0.95, Math.max(0.05, energyGainPct / 100)),
      scrap_reduction_ratio: Math.min(0.95, Math.max(0.05, scrapReductionPct / 100)),
      pilot_cost_ngn: Math.max(100_000, pilotCost),
      image_url: imageDataUrl ?? getSectorSchematicSvg(sectors[0] ?? "Plastics & Packaging"),
    });

    setTitle("");
    setLeadResearcher("");
    setSummary("");
    setImageDataUrl(null);
    setUploadedFileName(null);
    setOpen(false);
  };

  const previewSrc =
    imageDataUrl ?? getSectorSchematicSvg(sectors[0] ?? "Plastics & Packaging");

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-xl">
        <DialogHeader>
          <div className="flex items-center gap-2">
            <Badge
              variant="outline"
              className="border-emerald-300 bg-emerald-50 font-mono text-[10px] font-semibold text-emerald-800"
            >
              LRIDF 2026 LIVE INTAKE
            </Badge>
          </div>
          <DialogTitle className="flex items-center gap-2 text-base font-semibold">
            <MaterialIcon name="science" size={20} className="text-emerald-800" />
            Onboard Fair Prototype
          </DialogTitle>
          <DialogDescription className="text-xs">
            Quickly register a LASUSTECH / LRIDF 2026 exhibit. Gate-cleared prototypes
            (TRL ≥ 4 &amp; Ethics) immediately rank in factory matching.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={(e) => void handleSubmit(e)} className="space-y-4">
          {/* 1. Core Identity */}
          <div className="space-y-3">
            <div className="space-y-1.5">
              <Label htmlFor="proto-title" className="text-xs font-medium">
                Prototype Title
              </Label>
              <Input
                id="proto-title"
                placeholder="e.g., Adaptive PID Barrel Thermal Controller for Extruders"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="min-h-[40px] text-xs"
              />
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div className="space-y-1.5">
                <Label htmlFor="proto-researcher" className="text-xs font-medium">
                  Lead Researcher / PI
                </Label>
                <Input
                  id="proto-researcher"
                  placeholder="e.g., Engr. Dr. Kemi Adewale"
                  value={leadResearcher}
                  onChange={(e) => setLeadResearcher(e.target.value)}
                  className="min-h-[40px] text-xs"
                />
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="proto-dept" className="text-xs font-medium">
                  LASUSTECH Department
                </Label>
                <Input
                  id="proto-dept"
                  value={department}
                  onChange={(e) => setDepartment(e.target.value)}
                  className="min-h-[40px] text-xs"
                />
              </div>
            </div>
          </div>

          {/* 2. Target MAN Sectors */}
          <div className="space-y-1.5">
            <Label className="text-xs font-medium">
              Target MAN Industrial Sectors ({sectors.length} selected)
            </Label>
            <div className="flex flex-wrap gap-1.5 rounded-lg border border-border bg-muted/20 p-2.5">
              {SECTOR_LIST.map((sector) => {
                const active = sectors.includes(sector);
                return (
                  <button
                    key={sector}
                    type="button"
                    onClick={() => toggleSector(sector)}
                    aria-pressed={active}
                    className={cn(
                      "rounded-full border px-2.5 py-1 text-[11px] font-medium transition-colors",
                      active
                        ? "border-primary bg-primary text-primary-foreground"
                        : "border-border bg-background text-muted-foreground hover:border-primary/40 hover:text-foreground"
                    )}
                  >
                    {sector}
                  </button>
                );
              })}
            </div>
          </div>

          {/* 3. Readiness & Budget */}
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <Label htmlFor="proto-trl" className="text-xs font-medium">
                Readiness (TRL 1–9)
              </Label>
              <Select
                value={String(trlLevel)}
                onValueChange={(val) => {
                  if (val) setTrlLevel(Number(val));
                }}
              >
                <SelectTrigger id="proto-trl" className="min-h-[40px] w-full font-mono text-xs">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((level) => (
                    <SelectItem key={level} value={String(level)} className="font-mono text-xs">
                      TRL {level} {level >= 4 ? "(Pilot Ready)" : "(Lab)"}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="proto-cost" className="text-xs font-medium">
                30-Day Pilot Cost (₦)
              </Label>
              <Input
                id="proto-cost"
                type="number"
                min={100000}
                step={100000}
                value={pilotCost}
                onChange={(e) => setPilotCost(Number(e.target.value) || 0)}
                className="min-h-[40px] font-mono text-xs tabular-nums"
              />
            </div>
          </div>

          {/* Optional Impact Tuning */}
          <div>
            <button
              type="button"
              onClick={() => setShowImpactTuning((prev) => !prev)}
              className="inline-flex items-center gap-1 font-mono text-[11px] text-muted-foreground hover:text-foreground"
            >
              <MaterialIcon
                name={showImpactTuning ? "keyboard_arrow_up" : "keyboard_arrow_down"}
                size={15}
              />
              {showImpactTuning
                ? "Hide projected savings tuning"
                : `Projected impact: ${energyGainPct}% energy · ${scrapReductionPct}% scrap cut (edit)`}
            </button>

            {showImpactTuning && (
              <div className="mt-2 grid grid-cols-2 gap-3 rounded-lg border border-border bg-muted/20 p-3">
                <div className="space-y-1">
                  <Label htmlFor="proto-energy" className="text-xs font-medium">
                    Energy Gain (%)
                  </Label>
                  <Input
                    id="proto-energy"
                    type="number"
                    min={5}
                    max={95}
                    value={energyGainPct}
                    onChange={(e) => setEnergyGainPct(Number(e.target.value) || 0)}
                    className="font-mono text-xs tabular-nums"
                  />
                </div>
                <div className="space-y-1">
                  <Label htmlFor="proto-scrap" className="text-xs font-medium">
                    Scrap Cut (%)
                  </Label>
                  <Input
                    id="proto-scrap"
                    type="number"
                    min={5}
                    max={95}
                    value={scrapReductionPct}
                    onChange={(e) => setScrapReductionPct(Number(e.target.value) || 0)}
                    className="font-mono text-xs tabular-nums"
                  />
                </div>
              </div>
            )}
          </div>

          {/* 4. Technical Abstract */}
          <div className="space-y-1.5">
            <Label htmlFor="proto-summary" className="text-xs font-medium">
              Shop-Floor Solution Summary
            </Label>
            <Textarea
              id="proto-summary"
              rows={2}
              placeholder="What plant bottleneck does it solve? (e.g., thermal drift, diesel load, air leaks, moisture)..."
              value={summary}
              onChange={(e) => setSummary(e.target.value)}
              className="resize-none text-xs"
            />
          </div>

          {/* 5. Upload Section */}
          <div className="space-y-2 rounded-xl border border-dashed border-border bg-muted/20 p-3">
            <div className="flex items-center justify-between gap-2">
              <Label htmlFor="proto-photo" className="text-xs font-semibold">
                Upload Prototype Photo / Booth Snapshot (Optional)
              </Label>
              {imageDataUrl && (
                <button
                  type="button"
                  onClick={() => {
                    setImageDataUrl(null);
                    setUploadedFileName(null);
                  }}
                  className="font-mono text-[10px] text-muted-foreground underline hover:text-foreground"
                >
                  Use CAD schematic
                </button>
              )}
            </div>

            <label
              htmlFor="proto-photo"
              className="flex cursor-pointer items-center justify-between gap-3 rounded-lg border border-border bg-background px-3 py-2.5 text-xs transition-colors hover:border-primary/50"
            >
              <div className="flex items-center gap-2.5 truncate">
                <MaterialIcon name="publish" size={16} className="text-primary" />
                <span className="truncate font-medium">
                  {uploadedFileName
                    ? uploadedFileName
                    : "Choose photo or take snapshot (auto-compressed)"}
                </span>
              </div>
              <span className="shrink-0 rounded-md bg-muted px-2 py-1 font-mono text-[10px]">
                Browse
              </span>
            </label>
            <Input
              id="proto-photo"
              type="file"
              accept="image/*"
              onChange={(e) => void handleImageChange(e)}
              className="sr-only"
            />

            <div className="overflow-hidden rounded-lg border border-zinc-200 bg-zinc-50">
              <img
                src={previewSrc}
                alt="Prototype visual preview"
                className={
                  imageDataUrl && !isSvgDataUri(imageDataUrl)
                    ? "h-24 w-full object-cover"
                    : "h-24 w-full object-contain p-1.5"
                }
              />
            </div>
          </div>

          {/* 6. Ethics Gate */}
          <label className="flex cursor-pointer items-start gap-2.5 rounded-lg border border-border bg-muted/30 p-3 text-xs">
            <Checkbox
              checked={ethicsCleared}
              onCheckedChange={(checked) => setEthicsCleared(Boolean(checked))}
              className="mt-0.5"
            />
            <div className="flex-1">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-semibold text-foreground">
                  LASUSTECH Ethics Clearance Verified
                </span>
                <Badge
                  variant="outline"
                  className={
                    gateReady
                      ? "border-emerald-300 bg-emerald-50 font-mono text-[10px] text-emerald-800"
                      : "border-amber-300 bg-amber-50 font-mono text-[10px] text-amber-800"
                  }
                >
                  {gateReady ? "GATE PASSED" : "PRE-COMMERCIAL"}
                </Badge>
              </div>
              <div className="mt-0.5 text-[11px] text-muted-foreground">
                Required before shop-floor deployment. Unchecked or TRL &lt; 4 records are saved as Pre-Commercial.
              </div>
            </div>
          </label>

          {error && (
            <Alert variant="destructive">
              <MaterialIcon name="error" size={18} />
              <AlertTitle className="text-xs font-semibold">Validation Error</AlertTitle>
              <AlertDescription className="text-xs">{error}</AlertDescription>
            </Alert>
          )}

          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              onClick={() => setOpen(false)}
              disabled={isLoading}
            >
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={isLoading}
              className="bg-primary text-primary-foreground hover:bg-primary/90"
            >
              <MaterialIcon name="publish" size={16} />
              {isLoading ? "Submitting..." : "Submit to Registry & Re-Rank"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
