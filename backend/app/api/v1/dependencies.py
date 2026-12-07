from functools import lru_cache

from app.repositories.memory_store import InMemoryRegistryRepository, RegistryRepository
from app.services.matchmaking import MatchmakingEngine
from app.services.recp_engine import RECPDiagnosticEngine
from app.services.tag_extractor import HybridTagExtractor, TagExtractor


@lru_cache
def get_repository() -> RegistryRepository:
    return InMemoryRegistryRepository()


@lru_cache
def get_recp_engine() -> RECPDiagnosticEngine:
    return RECPDiagnosticEngine()


@lru_cache
def get_matchmaking_engine() -> MatchmakingEngine:
    return MatchmakingEngine()


@lru_cache
def get_tag_extractor() -> TagExtractor:
    return HybridTagExtractor()
