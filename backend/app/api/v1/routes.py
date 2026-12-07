from typing import Annotated
from uuid import uuid4

from fastapi import APIRouter, Depends, status

from app.api.v1.dependencies import (
    get_matchmaking_engine,
    get_recp_engine,
    get_repository,
    get_tag_extractor,
)
from app.core.config import settings
from app.data.benchmarks import SECTOR_BENCHMARKS
from app.repositories.memory_store import RegistryRepository
from app.schemas.offtake import (
    AnalyzeResponse,
    FactoryChallenge,
    FactoryChallengeInput,
    PresetsResponse,
    PrototypeIntakeInput,
    ResearchPrototype,
)
from app.services.matchmaking import MatchmakingEngine
from app.services.recp_engine import RECPDiagnosticEngine
from app.services.tag_extractor import TagExtractor

router = APIRouter(prefix="/api/v1", tags=["offtake-v1"])


@router.get("/health")
def health_check() -> dict[str, str]:
    """Service and engine readiness check."""
    return {"status": "ok", "service": settings.app_name}


@router.get("/presets", response_model=PresetsResponse)
def get_presets(
    repo: Annotated[RegistryRepository, Depends(get_repository)],
) -> PresetsResponse:
    """Return seeded MAN industrial presets, prototype registry, and sector benchmarks."""
    return PresetsResponse(
        factories=repo.list_factories(),
        prototypes=repo.list_prototypes(),
        benchmarks=SECTOR_BENCHMARKS,
    )


@router.post("/diagnose", response_model=AnalyzeResponse)
async def diagnose_factory(
    payload: FactoryChallengeInput,
    repo: Annotated[RegistryRepository, Depends(get_repository)],
    recp_engine: Annotated[RECPDiagnosticEngine, Depends(get_recp_engine)],
    matchmaking: Annotated[MatchmakingEngine, Depends(get_matchmaking_engine)],
    tag_extractor: Annotated[TagExtractor, Depends(get_tag_extractor)],
) -> AnalyzeResponse:
    """Run deterministic ISO 50001 RECP diagnostic and rank eligible R&D prototypes."""
    extracted_tags, tag_source = await tag_extractor.extract(payload.problem_narrative)
    challenge = FactoryChallenge(
        id=f"challenge-{uuid4().hex[:8]}",
        **payload.model_dump(),
        extracted_tags=extracted_tags,
        tag_extraction_source=tag_source,
    )
    diagnostic = recp_engine.diagnose(payload)
    matches = matchmaking.rank_matches(
        challenge=challenge,
        diagnostic=diagnostic,
        prototypes=repo.list_prototypes(),
    )
    return AnalyzeResponse(
        challenge=challenge,
        diagnostic=diagnostic,
        matches=matches,
    )


@router.post(
    "/prototypes",
    response_model=ResearchPrototype,
    status_code=status.HTTP_201_CREATED,
)
async def onboard_prototype(
    payload: PrototypeIntakeInput,
    repo: Annotated[RegistryRepository, Depends(get_repository)],
    tag_extractor: Annotated[TagExtractor, Depends(get_tag_extractor)],
) -> ResearchPrototype:
    """Onboard a live LRIDF 2026 prototype with automatic capability tag extraction."""
    capability_tags, _ = await tag_extractor.extract(f"{payload.title} {payload.summary}")
    prototype = ResearchPrototype(
        id=f"live-proto-{uuid4().hex[:8]}",
        **payload.model_dump(),
        capability_tags=capability_tags,
        data_source="LIVE_INTAKE",
    )
    return repo.add_prototype(prototype)
