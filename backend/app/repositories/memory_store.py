from typing import Protocol

from app.data.benchmarks import PRESET_FACTORIES, PRESET_PROTOTYPES
from app.schemas.offtake import FactoryChallenge, ResearchPrototype


class RegistryRepository(Protocol):
    """Persistence contract for factory presets and R&D prototypes."""

    def list_factories(self) -> list[FactoryChallenge]: ...

    def list_prototypes(self) -> list[ResearchPrototype]: ...

    def add_prototype(self, prototype: ResearchPrototype) -> ResearchPrototype: ...


class InMemoryRegistryRepository:
    """In-memory store seeded with MAN presets and LASUSTECH prototypes."""

    def __init__(self) -> None:
        self._factories: list[FactoryChallenge] = [f.model_copy() for f in PRESET_FACTORIES]
        self._prototypes: list[ResearchPrototype] = [p.model_copy() for p in PRESET_PROTOTYPES]

    def list_factories(self) -> list[FactoryChallenge]:
        return list(self._factories)

    def list_prototypes(self) -> list[ResearchPrototype]:
        return list(self._prototypes)

    def add_prototype(self, prototype: ResearchPrototype) -> ResearchPrototype:
        # Insert live fair exhibits at the top of the registry per FR-3.3
        self._prototypes.insert(0, prototype)
        return prototype
