import json
import logging
import re
from typing import Literal, Protocol

from openai import AsyncOpenAI, OpenAIError

from app.core.config import settings

logger = logging.getLogger(__name__)

TagSource = Literal["LLM", "DETERMINISTIC_FALLBACK"]

KEYWORD_TAG_MAP: dict[str, tuple[str, ...]] = {
    "thermal": ("thermal", "heat", "temperature", "barrel", "burner", "oven", "kiln", "pid"),
    "extruder": ("extruder", "extrusion", "screw", "blow mould", "moulding", "die"),
    "diesel": ("diesel", "generator", "gen-set", "genset", "fuel", "kva", "power"),
    "nozzle": ("nozzle", "clog", "orifice", "die-head", "injector"),
    "dryer": ("dryer", "drying", "flash dry", "dehydrat"),
    "moisture": ("moisture", "humid", "wet", "damp", "caking", "water"),
    "compressor": ("compressor", "pneumatic", "compressed air", "bar", "psi", "vfd"),
    "leak": ("leak", "sealing", "seal", "evaporation", "pressure drop", "valve"),
    "viscosity": ("viscosity", "rheology", "melt", "emulsion", "thick", "slurry"),
    "counterfeit": ("counterfeit", "tamper", "authenticity", "batch code", "adulterat"),
    "milling": ("mill", "milling", "grinding", "cassava", "maize", "grain"),
    "stamping": ("stamping", "press", "punch", "burr", "sheet metal"),
    "cnc": ("cnc", "machining", "tooling", "alloy", "lathe"),
    "mixing": ("mix", "mixing", "impeller", "high-shear", "agitator", "blend"),
}


class TagExtractor(Protocol):
    """Abstraction for extracting standardized engineering tags from text."""

    async def extract(self, text: str) -> tuple[list[str], TagSource]: ...


class DeterministicTagExtractor:
    """Fast, offline-safe keyword matcher for industrial bottleneck & prototype tags."""

    def extract_sync(self, text: str) -> list[str]:
        normalized = text.lower()
        matched: list[str] = []
        for tag, keywords in KEYWORD_TAG_MAP.items():
            if any(re.search(rf"\b{re.escape(kw)}", normalized) for kw in keywords):
                matched.append(tag)
        return matched or ["thermal", "diesel"]

    async def extract(self, text: str) -> tuple[list[str], TagSource]:
        return self.extract_sync(text), "DETERMINISTIC_FALLBACK"


class HybridTagExtractor:
    """Uses OpenAI-compatible tag classification with a strict timeout and deterministic fallback."""

    def __init__(
        self,
        *,
        api_key: str | None = None,
        base_url: str | None = None,
        model: str | None = None,
        timeout_seconds: float | None = None,
    ) -> None:
        self._api_key = api_key if api_key is not None else settings.openai_api_key
        self._base_url = base_url if base_url is not None else settings.openai_base_url
        self._model = model if model is not None else settings.openai_model
        self._timeout = (
            timeout_seconds if timeout_seconds is not None else settings.llm_timeout_seconds
        )
        self._fallback = DeterministicTagExtractor()
        self._allowed_tags = set(KEYWORD_TAG_MAP.keys())

    async def extract(self, text: str) -> tuple[list[str], TagSource]:
        if not self._api_key:
            return await self._fallback.extract(text)

        try:
            client = AsyncOpenAI(
                api_key=self._api_key,
                base_url=self._base_url,
                timeout=self._timeout,
            )
            prompt = (
                "Extract up to 6 standardized industrial engineering tags from the text below. "
                f"Only choose from: {sorted(self._allowed_tags)}. "
                'Return strict JSON: {"tags": ["tag1", "tag2"]}.'
            )
            response = await client.chat.completions.create(
                model=self._model,
                temperature=0,
                response_format={"type": "json_object"},
                messages=[
                    {"role": "system", "content": prompt},
                    {"role": "user", "content": text},
                ],
            )
            content = response.choices[0].message.content or "{}"
            parsed = json.loads(content)
            raw_tags = parsed.get("tags", [])
            valid_tags = [
                str(t).strip().lower()
                for t in raw_tags
                if str(t).strip().lower() in self._allowed_tags
            ]
            if valid_tags:
                return list(dict.fromkeys(valid_tags)), "LLM"
        except (OpenAIError, OSError, TimeoutError, ValueError, KeyError) as exc:
            logger.warning("LLM tag extraction failed, using deterministic fallback: %s", exc)

        return await self._fallback.extract(text)
