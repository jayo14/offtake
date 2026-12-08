import type { SectorName } from "@/types/offtake";

function encodeSvgDataUri(svg: string): string {
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg.trim())}`;
}

function wrapCadFrame(title: string, code: string, innerSvg: string): string {
  return encodeSvgDataUri(`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 280" width="640" height="280">
  <defs>
    <pattern id="cad-grid" width="20" height="20" patternUnits="userSpaceOnUse">
      <path d="M 20 0 L 0 0 0 20" fill="none" stroke="#E4E4E7" stroke-width="0.75"/>
    </pattern>
  </defs>
  <rect width="640" height="280" fill="#FAFAFA"/>
  <rect width="640" height="280" fill="url(#cad-grid)"/>
  <rect x="10" y="10" width="620" height="260" rx="6" fill="none" stroke="#09090B" stroke-width="1.5"/>
  <rect x="10" y="10" width="620" height="26" fill="#09090B"/>
  <text x="22" y="27" font-family="monospace" font-size="11" font-weight="700" fill="#FAFAFA" letter-spacing="1">${code} · ${title}</text>
  <circle cx="614" cy="23" r="4" fill="#065F46"/>
  ${innerSvg}
  <text x="22" y="258" font-family="monospace" font-size="10" fill="#52525B">LASUSTECH CAD SCHEMATIC · SCALE 1:10 · ISO 50001 PILOT</text>
</svg>`);
}

export const PROTOTYPE_SCHEMATICS: Record<string, string> = {
  "sim-proto-thermal-extruder": wrapCadFrame(
    "PID EXTRUDER THERMAL STABILISER",
    "CAD-01",
    `
    <rect x="70" y="108" width="330" height="58" rx="6" fill="#FFFFFF" stroke="#09090B" stroke-width="2"/>
    <path d="M90 124 L380 124 M90 150 L380 150" stroke="#065F46" stroke-width="1.5" stroke-dasharray="6 4"/>
    <rect x="125" y="96" width="34" height="82" rx="3" fill="none" stroke="#065F46" stroke-width="2"/>
    <rect x="205" y="96" width="34" height="82" rx="3" fill="none" stroke="#065F46" stroke-width="2"/>
    <rect x="285" y="96" width="34" height="82" rx="3" fill="none" stroke="#065F46" stroke-width="2"/>
    <polygon points="400,115 445,129 445,145 400,159" fill="#E4E4E7" stroke="#09090B" stroke-width="2"/>
    <line x1="445" y1="137" x2="485" y2="137" stroke="#065F46" stroke-width="3"/>
    <rect x="485" y="92" width="110" height="86" rx="6" fill="#FFFFFF" stroke="#09090B" stroke-width="2"/>
    <text x="502" y="116" font-family="monospace" font-size="11" font-weight="700" fill="#065F46">PID LOOP</text>
    <text x="502" y="136" font-family="monospace" font-size="10" fill="#09090B">T1: 194.2°C</text>
    <text x="502" y="152" font-family="monospace" font-size="10" fill="#09090B">ΔT: ±0.4°C</text>
    <path d="M540 92 L540 68 L142 68 L142 96" fill="none" stroke="#065F46" stroke-width="1.5"/>
    <circle cx="142" cy="68" r="3" fill="#065F46"/>
    `
  ),
  "sim-proto-biomass-dryer": wrapCadFrame(
    "SOLAR-THERMAL FLASH DRYER",
    "CAD-02",
    `
    <polygon points="65,95 190,65 205,105 80,135" fill="#FFFFFF" stroke="#065F46" stroke-width="2"/>
    <line x1="95" y1="90" x2="175" y2="71" stroke="#065F46" stroke-width="1.5"/>
    <path d="M145 120 L145 162 L235 162" fill="none" stroke="#09090B" stroke-width="2"/>
    <rect x="235" y="88" width="160" height="110" rx="8" fill="#FFFFFF" stroke="#09090B" stroke-width="2"/>
    <path d="M255 143 Q285 118 315 143 T375 143" fill="none" stroke="#065F46" stroke-width="2"/>
    <text x="255" y="112" font-family="monospace" font-size="10" font-weight="700" fill="#09090B">FLASH CHAMBER</text>
    <text x="255" y="182" font-family="monospace" font-size="10" fill="#065F46">RH: 11.4% TARGET</text>
    <line x1="395" y1="143" x2="455" y2="143" stroke="#09090B" stroke-width="2"/>
    <rect x="455" y="102" width="130" height="82" rx="6" fill="#FFFFFF" stroke="#065F46" stroke-width="2"/>
    <text x="469" y="126" font-family="monospace" font-size="10" font-weight="700" fill="#065F46">MOISTURE PROBE</text>
    <text x="469" y="146" font-family="monospace" font-size="10" fill="#09090B">BURNER: -38%</text>
    <text x="469" y="164" font-family="monospace" font-size="10" fill="#09090B">PLENUM: ACTIVE</text>
    `
  ),
  "sim-proto-ultrasonic-air": wrapCadFrame(
    "ULTRASONIC AIR LEAK & VFD",
    "CAD-03",
    `
    <rect x="65" y="96" width="120" height="92" rx="8" fill="#FFFFFF" stroke="#09090B" stroke-width="2"/>
    <text x="82" y="124" font-family="monospace" font-size="11" font-weight="700" fill="#09090B">VFD TRIM</text>
    <text x="82" y="144" font-family="monospace" font-size="10" fill="#065F46">6.8 BAR</text>
    <text x="82" y="162" font-family="monospace" font-size="10" fill="#09090B">IDLE CUT</text>
    <line x1="185" y1="142" x2="540" y2="142" stroke="#09090B" stroke-width="4"/>
    <line x1="185" y1="142" x2="540" y2="142" stroke="#FAFAFA" stroke-width="1.5" stroke-dasharray="8 6"/>
    <circle cx="330" cy="142" r="14" fill="#FFFFFF" stroke="#065F46" stroke-width="2"/>
    <path d="M312 110 Q330 92 348 110 M302 98 Q330 74 358 98" fill="none" stroke="#065F46" stroke-width="1.75"/>
    <rect x="445" y="88" width="135" height="96" rx="6" fill="#FFFFFF" stroke="#09090B" stroke-width="2"/>
    <text x="460" y="114" font-family="monospace" font-size="10" font-weight="700" fill="#065F46">ACOUSTIC EDGE</text>
    <text x="460" y="134" font-family="monospace" font-size="10" fill="#09090B">40 kHz ARRAY</text>
    <text x="460" y="152" font-family="monospace" font-size="10" fill="#09090B">LEAK: SEALED</text>
    `
  ),
  "sim-proto-rheology-mixer": wrapCadFrame(
    "INLINE VISCOMETER & BATCH",
    "CAD-04",
    `
    <path d="M110 80 L110 185 Q110 205 130 205 L260 205 Q280 205 280 185 L280 80 Z" fill="#FFFFFF" stroke="#09090B" stroke-width="2"/>
    <line x1="195" y1="62" x2="195" y2="175" stroke="#09090B" stroke-width="2.5"/>
    <rect x="155" y="168" width="80" height="10" rx="3" fill="#065F46"/>
    <path d="M120 125 Q155 112 195 125 T270 125" fill="none" stroke="#065F46" stroke-width="1.75"/>
    <line x1="280" y1="150" x2="365" y2="150" stroke="#09090B" stroke-width="2"/>
    <rect x="365" y="92" width="205" height="104" rx="6" fill="#FFFFFF" stroke="#09090B" stroke-width="2"/>
    <text x="382" y="118" font-family="monospace" font-size="11" font-weight="700" fill="#065F46">RHEOLOGY + QR SEAL</text>
    <text x="382" y="140" font-family="monospace" font-size="10" fill="#09090B">VISCOSITY: 2,400 cP</text>
    <text x="382" y="158" font-family="monospace" font-size="10" fill="#09090B">IMPELLER: AUTO-GOV</text>
    <rect x="515" y="138" width="38" height="38" fill="none" stroke="#065F46" stroke-width="1.5"/>
    <rect x="523" y="146" width="10" height="10" fill="#09090B"/>
    <rect x="537" y="158" width="10" height="10" fill="#065F46"/>
    `
  ),
  "sim-proto-diesel-synchro": wrapCadFrame(
    "GEN-GRID LOAD GOVERNOR",
    "CAD-05",
    `
    <rect x="65" y="82" width="130" height="50" rx="6" fill="#FFFFFF" stroke="#09090B" stroke-width="2"/>
    <text x="84" y="111" font-family="monospace" font-size="11" font-weight="700" fill="#09090B">DIESEL GENSET</text>
    <rect x="65" y="156" width="130" height="50" rx="6" fill="#FFFFFF" stroke="#065F46" stroke-width="2"/>
    <text x="88" y="185" font-family="monospace" font-size="11" font-weight="700" fill="#065F46">DISCO / IPP</text>
    <path d="M195 107 L270 107 L270 144 L315 144 M195 181 L270 181 L270 144" fill="none" stroke="#09090B" stroke-width="2"/>
    <rect x="315" y="92" width="145" height="104" rx="8" fill="#FFFFFF" stroke="#09090B" stroke-width="2"/>
    <text x="332" y="120" font-family="monospace" font-size="11" font-weight="700" fill="#065F46">PF GOVERNOR</text>
    <text x="332" y="144" font-family="monospace" font-size="10" fill="#09090B">COS φ: 0.96</text>
    <text x="332" y="164" font-family="monospace" font-size="10" fill="#09090B">kVA PEAK: -32%</text>
    <line x1="460" y1="144" x2="575" y2="144" stroke="#065F46" stroke-width="3"/>
    <polygon points="575,136 592,144 575,152" fill="#065F46"/>
    `
  ),
  "sim-proto-unready-concept": wrapCadFrame(
    "THERMOELECTRIC HARVESTER (TRL 2)",
    "CAD-06",
    `
    <rect x="115" y="88" width="410" height="108" rx="6" fill="#FFFFFF" stroke="#09090B" stroke-width="1.5" stroke-dasharray="6 4"/>
    <rect x="150" y="114" width="120" height="56" rx="4" fill="#FAFAFA" stroke="#09090B" stroke-width="2"/>
    <text x="166" y="146" font-family="monospace" font-size="10" font-weight="700" fill="#09090B">GRAPHENE TILE</text>
    <path d="M270 142 L355 142" stroke="#065F46" stroke-width="2" stroke-dasharray="4 4"/>
    <rect x="355" y="114" width="135" height="56" rx="4" fill="#FAFAFA" stroke="#065F46" stroke-width="2"/>
    <text x="372" y="138" font-family="monospace" font-size="10" font-weight="700" fill="#065F46">PRE-COMMERCIAL</text>
    <text x="372" y="156" font-family="monospace" font-size="10" fill="#09090B">ETHICS PENDING</text>
    `
  ),
};

export function getSectorSchematicSvg(sector: SectorName): string {
  switch (sector) {
    case "Plastics & Packaging":
    case "Plastics, Rubber & Foam":
      return PROTOTYPE_SCHEMATICS["sim-proto-thermal-extruder"];
    case "Food & Agro-Processing":
    case "Pulp, Paper, Printing & Publishing":
      return PROTOTYPE_SCHEMATICS["sim-proto-biomass-dryer"];
    case "Metal & Fabrication":
    case "Motor Vehicle & Miscellaneous Assembly":
    case "Non-Metallic Mineral Products":
      return PROTOTYPE_SCHEMATICS["sim-proto-ultrasonic-air"];
    case "Chemicals & Paints":
      return PROTOTYPE_SCHEMATICS["sim-proto-rheology-mixer"];
    case "Electrical & Electronics":
      return PROTOTYPE_SCHEMATICS["sim-proto-diesel-synchro"];
    default:
      return PROTOTYPE_SCHEMATICS["sim-proto-diesel-synchro"];
  }
}

export function isSvgDataUri(url?: string | null): boolean {
  return Boolean(url && url.startsWith("data:image/svg+xml"));
}
