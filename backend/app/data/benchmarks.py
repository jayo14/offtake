from app.schemas.offtake import (
    FactoryChallenge,
    ResearchPrototype,
    SectorBenchmark,
    SectorName,
)

SECTOR_BENCHMARKS: dict[SectorName, SectorBenchmark] = {
    "Plastics & Packaging": SectorBenchmark(
        sector="Plastics & Packaging",
        benchmark_energy_cost_per_ton_ngn=92_000.0,
        benchmark_scrap_rate_pct=3.2,
        primary_unit_operations="Extrusion, blow moulding, thermal barrel heating, die tooling",
    ),
    "Food & Agro-Processing": SectorBenchmark(
        sector="Food & Agro-Processing",
        benchmark_energy_cost_per_ton_ngn=68_000.0,
        benchmark_scrap_rate_pct=4.0,
        primary_unit_operations="Flash drying, moisture control, milling, aseptic packaging",
    ),
    "Metal & Fabrication": SectorBenchmark(
        sector="Metal & Fabrication",
        benchmark_energy_cost_per_ton_ngn=115_000.0,
        benchmark_scrap_rate_pct=2.8,
        primary_unit_operations="Pneumatic stamping, compressed air lines, CNC/alloy tooling",
    ),
    "Chemicals & Paints": SectorBenchmark(
        sector="Chemicals & Paints",
        benchmark_energy_cost_per_ton_ngn=79_000.0,
        benchmark_scrap_rate_pct=2.5,
        primary_unit_operations="High-shear mixing, rheology/viscosity control, batch sealing",
    ),
    "Plastics, Rubber & Foam": SectorBenchmark(
        sector="Plastics, Rubber & Foam",
        benchmark_energy_cost_per_ton_ngn=96_000.0,
        benchmark_scrap_rate_pct=3.5,
        primary_unit_operations="Vulcanisation, foaming, calendaring, thermal curing",
    ),
    "Pulp, Paper, Printing & Publishing": SectorBenchmark(
        sector="Pulp, Paper, Printing & Publishing",
        benchmark_energy_cost_per_ton_ngn=84_000.0,
        benchmark_scrap_rate_pct=3.8,
        primary_unit_operations="Pulping, steam drying cylinders, offset press, trim waste recovery",
    ),
    "Electrical & Electronics": SectorBenchmark(
        sector="Electrical & Electronics",
        benchmark_energy_cost_per_ton_ngn=74_000.0,
        benchmark_scrap_rate_pct=2.2,
        primary_unit_operations="Cable extrusion, coil winding, reflow soldering, QA testing",
    ),
    "Non-Metallic Mineral Products": SectorBenchmark(
        sector="Non-Metallic Mineral Products",
        benchmark_energy_cost_per_ton_ngn=128_000.0,
        benchmark_scrap_rate_pct=3.4,
        primary_unit_operations="Kiln firing, clinker grinding, ceramic/glass thermal annealing",
    ),
    "Motor Vehicle & Miscellaneous Assembly": SectorBenchmark(
        sector="Motor Vehicle & Miscellaneous Assembly",
        benchmark_energy_cost_per_ton_ngn=105_000.0,
        benchmark_scrap_rate_pct=2.6,
        primary_unit_operations="Pneumatic assembly, paint booth curing, welding, torque QA",
    ),
}

PRESET_FACTORIES: list[FactoryChallenge] = [
    FactoryChallenge(
        id="sim-factory-ikorodu-polymer",
        company_name="Ikorodu Polymer & Extrusion Works Ltd",
        sector="Plastics & Packaging",
        location="Ikorodu Industrial Estate, Lagos",
        monthly_diesel_ngn=14_800_000.0,
        monthly_grid_ngn=4_200_000.0,
        monthly_output_tons=145.0,
        unit_value_ngn=1_350_000.0,
        scrap_rate_pct=8.4,
        problem_narrative=(
            "Severe thermal drift on twin-screw extruder barrels during diesel generator "
            "switchovers causes uneven melt viscosity, die-head nozzle clogging, and high "
            "start-up polymer scrap."
        ),
        extracted_tags=["thermal", "extruder", "diesel", "nozzle", "viscosity"],
        tag_extraction_source="DETERMINISTIC_FALLBACK",
        data_source="SIMULATED_BENCHMARK",
    ),
    FactoryChallenge(
        id="sim-factory-ikeja-agro",
        company_name="Oba Akran Agro-Milling & Foods Plc",
        sector="Food & Agro-Processing",
        location="Ikeja Industrial Zone, Lagos",
        monthly_diesel_ngn=11_400_000.0,
        monthly_grid_ngn=3_600_000.0,
        monthly_output_tons=170.0,
        unit_value_ngn=980_000.0,
        scrap_rate_pct=9.2,
        problem_narrative=(
            "High moisture variance in cassava and maize flash dryer chambers drives excessive "
            "diesel burner consumption and batch caking during humid wet-season runs."
        ),
        extracted_tags=["dryer", "moisture", "diesel", "thermal", "milling"],
        tag_extraction_source="DETERMINISTIC_FALLBACK",
        data_source="SIMULATED_BENCHMARK",
    ),
    FactoryChallenge(
        id="sim-factory-agbara-metal",
        company_name="Agbara Precision Stamping & Alloys Ltd",
        sector="Metal & Fabrication",
        location="Agbara / Lagos-Badagry Corridor",
        monthly_diesel_ngn=18_200_000.0,
        monthly_grid_ngn=5_100_000.0,
        monthly_output_tons=155.0,
        unit_value_ngn=2_100_000.0,
        scrap_rate_pct=6.9,
        problem_narrative=(
            "Unmonitored compressed air line leaks and pneumatic stamping pressure drops force "
            "compressors to run continuously on diesel, causing premature CNC die wear and burrs."
        ),
        extracted_tags=["compressor", "leak", "stamping", "diesel", "cnc"],
        tag_extraction_source="DETERMINISTIC_FALLBACK",
        data_source="SIMULATED_BENCHMARK",
    ),
    FactoryChallenge(
        id="sim-factory-ikeja-paints",
        company_name="Ikeja Coatings & Industrial Chemicals Ltd",
        sector="Chemicals & Paints",
        location="Oregun / Ikeja, Lagos",
        monthly_diesel_ngn=9_600_000.0,
        monthly_grid_ngn=3_900_000.0,
        monthly_output_tons=125.0,
        unit_value_ngn=1_650_000.0,
        scrap_rate_pct=6.5,
        problem_narrative=(
            "Inconsistent high-shear mixing viscosity and poor batch sealing lead to off-spec "
            "emulsion batches, solvent evaporation losses, and counterfeit packaging complaints."
        ),
        extracted_tags=["viscosity", "mixing", "leak", "counterfeit", "diesel"],
        tag_extraction_source="DETERMINISTIC_FALLBACK",
        data_source="SIMULATED_BENCHMARK",
    ),
]

PRESET_PROTOTYPES: list[ResearchPrototype] = [
    ResearchPrototype(
        id="sim-proto-thermal-extruder",
        title="PID Closed-Loop Extruder Thermal & Nozzle Stabiliser",
        department="Mechanical & Mechatronics Engineering, LASUSTECH",
        lead_researcher="Engr. Dr. Tunde Adeyemi",
        trl_level=6,
        ethics_cleared=True,
        sectors=["Plastics & Packaging"],
        capability_tags=["thermal", "extruder", "nozzle", "viscosity", "diesel"],
        summary=(
            "Retrofittable solid-state PID barrel zone controller with die-head thermocouple "
            "feedback that eliminates thermal overshoot during diesel-grid switchovers."
        ),
        energy_gain_ratio=0.42,
        scrap_reduction_ratio=0.55,
        pilot_cost_ngn=3_200_000.0,
        data_source="SIMULATED_BENCHMARK",
    ),
    ResearchPrototype(
        id="sim-proto-biomass-dryer",
        title="Hybrid Solar-Thermal Flash Dryer Moisture Controller",
        department="Agricultural & Bio-Systems Engineering, LASUSTECH",
        lead_researcher="Prof. Funke Ogunleye",
        trl_level=5,
        ethics_cleared=True,
        sectors=["Food & Agro-Processing"],
        capability_tags=["dryer", "moisture", "thermal", "milling", "diesel"],
        summary=(
            "Automated inline capacitive moisture sensor and heat-recovery plenum that cuts "
            "diesel burner duty cycle by 38% and prevents batch caking."
        ),
        energy_gain_ratio=0.46,
        scrap_reduction_ratio=0.48,
        pilot_cost_ngn=2_850_000.0,
        data_source="SIMULATED_BENCHMARK",
    ),
    ResearchPrototype(
        id="sim-proto-ultrasonic-air",
        title="Ultrasonic Compressed-Air Leak & VFD Load Balancer",
        department="Electrical & Electronics Engineering, LASUSTECH",
        lead_researcher="Dr. Chinedu Okafor",
        trl_level=5,
        ethics_cleared=True,
        sectors=["Metal & Fabrication", "Plastics & Packaging"],
        capability_tags=["compressor", "leak", "stamping", "diesel", "cnc"],
        summary=(
            "Edge acoustic leak-locator and variable-frequency compressor trim module that "
            "stabilises pneumatic line pressure and cuts idle diesel draw."
        ),
        energy_gain_ratio=0.40,
        scrap_reduction_ratio=0.35,
        pilot_cost_ngn=3_500_000.0,
        data_source="SIMULATED_BENCHMARK",
    ),
    ResearchPrototype(
        id="sim-proto-rheology-mixer",
        title="Inline Ultrasonic Viscometer & High-Shear Batch Controller",
        department="Chemical & Polymer Engineering, LASUSTECH",
        lead_researcher="Dr. Amina Bello",
        trl_level=4,
        ethics_cleared=True,
        sectors=["Chemicals & Paints", "Plastics & Packaging"],
        capability_tags=["viscosity", "mixing", "leak", "counterfeit"],
        summary=(
            "Non-invasive inline rheology probe and automated impeller speed governor for "
            "zero-waste emulsion batching and tamper-evident seal verification."
        ),
        energy_gain_ratio=0.28,
        scrap_reduction_ratio=0.52,
        pilot_cost_ngn=2_600_000.0,
        data_source="SIMULATED_BENCHMARK",
    ),
    ResearchPrototype(
        id="sim-proto-diesel-synchro",
        title="Smart Gen-Grid Load Shedding & Power Factor Governor",
        department="Electrical & Electronics Engineering, LASUSTECH",
        lead_researcher="Engr. Segun Balogun",
        trl_level=6,
        ethics_cleared=True,
        sectors=[
            "Plastics & Packaging",
            "Food & Agro-Processing",
            "Metal & Fabrication",
            "Chemicals & Paints",
        ],
        capability_tags=["diesel", "compressor", "thermal", "extruder", "dryer"],
        summary=(
            "Cross-sector reactive power compensator and inductive motor soft-starter that "
            "reduces captive diesel kVA peaks across heavy plant machinery."
        ),
        energy_gain_ratio=0.32,
        scrap_reduction_ratio=0.15,
        pilot_cost_ngn=2_400_000.0,
        data_source="SIMULATED_BENCHMARK",
    ),
    ResearchPrototype(
        id="sim-proto-unready-concept",
        title="Graphene-Coated Waste Heat Thermoelectric Harvester",
        department="Materials & Metallurgical Engineering, LASUSTECH",
        lead_researcher="M.Sc. Research Cohort",
        trl_level=2,
        ethics_cleared=False,
        sectors=["Plastics & Packaging", "Metal & Fabrication"],
        capability_tags=["thermal", "diesel", "extruder"],
        summary=(
            "Early benchtop thermoelectric tile concept; pending LASUSTECH Research Ethics "
            "Committee clearance and industrial safety validation."
        ),
        energy_gain_ratio=0.20,
        scrap_reduction_ratio=0.10,
        pilot_cost_ngn=4_800_000.0,
        data_source="SIMULATED_BENCHMARK",
    ),
]
