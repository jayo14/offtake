import asyncio

from app.services.tag_extractor import DeterministicTagExtractor, HybridTagExtractor


def test_deterministic_tag_extractor_matches_industrial_keywords() -> None:
    extractor = DeterministicTagExtractor()
    tags = extractor.extract_sync(
        "Thermal drift on extruder barrel during diesel switchover causes nozzle clogging."
    )
    assert "thermal" in tags
    assert "extruder" in tags
    assert "diesel" in tags
    assert "nozzle" in tags


def test_hybrid_extractor_falls_back_when_no_api_key() -> None:
    extractor = HybridTagExtractor(api_key="")
    tags, source = asyncio.run(
        extractor.extract("Compressed air line leak and stamping pressure drop.")
    )
    assert source == "DETERMINISTIC_FALLBACK"
    assert "compressor" in tags
    assert "leak" in tags
    assert "stamping" in tags
