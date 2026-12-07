import { HelpGlossaryCard } from "@/components/shared/help-glossary-card";

const GLOSSARY_ITEMS = [
  {
    term: "ISO 50001 / RECP Diagnostic",
    icon: "analytics",
    plainMeaning:
      "A standardized energy and resource-efficiency check. Offtake compares your monthly diesel, grid power, and scrap rate against MAN sector benchmarks using pure arithmetic—no AI ever invents a Naira figure.",
  },
  {
    term: "TRL (Technology Readiness Level)",
    icon: "engineering",
    plainMeaning:
      "A 1-to-9 scale showing how mature an invention is. Only prototypes at TRL 4 or higher (validated outside a basic lab bench) can enter factory matching.",
  },
  {
    term: "LASUSTECH Ethics Clearance",
    icon: "verified_user",
    plainMeaning:
      "Mandatory safety and institutional clearance under LASUSTECH's March 2026 policy. Projects without ethics clearance are held as Pre-Commercial and blocked from factory matching.",
  },
  {
    term: "Payback Months",
    icon: "schedule",
    plainMeaning:
      "How many months of projected energy and scrap savings it takes to recover the 30-day pilot budget (or your net co-pay after a LASRIC grant or SAIL loan).",
  },
  {
    term: "LASRIC 50/50 Co-Funding",
    icon: "account_balance",
    plainMeaning:
      "Lagos State Science Research and Innovation Council seed grant model where 50% of the pilot budget is grant-covered and the factory pays 50%.",
  },
  {
    term: "SAIL 6% MSME Facility",
    icon: "payments",
    plainMeaning:
      "Concessional 6% MSME credit structure covering 70% of the pilot budget alongside 30% factory equity.",
  },
  {
    term: "Simulated Benchmark vs. Live Intake",
    icon: "fact_check",
    plainMeaning:
      "Pre-loaded MAN factory examples and sample prototypes are always badged SIMULATED BENCHMARK. Any plant numbers or LRIDF 2026 exhibits you submit live are badged LIVE INTAKE.",
  },
  {
    term: "Local Offline Mode",
    icon: "offline_bolt",
    plainMeaning:
      "If the FastAPI backend is unreachable for more than 1.8 seconds, Offtake automatically runs an identical deterministic TypeScript engine in your browser so diagnostics and PDF exports never stall.",
  },
];

export default function HelpPage() {
  return (
    <div className="space-y-5">
      <div>
        <div className="font-mono text-xs tracking-wider text-primary uppercase">
          Plain-Words Guide
        </div>
        <h1 className="font-display mt-1 text-2xl font-semibold tracking-tight sm:text-3xl">
          How Offtake{" "}
          <span className="font-serif-accent text-primary">works</span>
        </h1>
        <p className="mt-1 text-xs text-muted-foreground">
          Key terms used across the diagnostic, prototype registry, and 30-day
          pilot contract.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {GLOSSARY_ITEMS.map((item) => (
          <HelpGlossaryCard
            key={item.term}
            term={item.term}
            plainMeaning={item.plainMeaning}
            icon={item.icon}
          />
        ))}
      </div>
    </div>
  );
}
