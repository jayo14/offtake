"use client";

import { PlantForm } from "@/components/shared/plant-form";

export default function PlantPage() {
  return (
    <div className="space-y-4">
      <div>
        <div className="font-mono text-xs tracking-wider text-primary uppercase">
          Step 1 · Your Plant
        </div>
        <h1 className="font-display mt-1 text-2xl font-semibold tracking-tight sm:text-3xl">
          Tell us what your plant <span className="font-serif-accent text-primary">spends</span>
        </h1>
      </div>

      <PlantForm />
    </div>
  );
}
