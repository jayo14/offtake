from app.schemas.offtake import (
    FactoryChallenge,
    MatchResult,
    RECPDiagnostic,
    ResearchPrototype,
)


class MatchmakingEngine:
    """Enforces the Commercial Readiness Gate and ranks R&D prototypes by payback-weighted fit."""

    MAX_TAG_SCORE = 50.0
    DIRECT_SECTOR_SCORE = 30.0
    CROSS_SECTOR_SCORE = 10.0
    MAX_FIT_SCORE = 98.0

    def rank_matches(
        self,
        *,
        challenge: FactoryChallenge,
        diagnostic: RECPDiagnostic,
        prototypes: list[ResearchPrototype],
        limit: int = 3,
    ) -> list[MatchResult]:
        """Filter to commercial-ready prototypes and return top matches sorted by fit_score."""
        eligible = [proto for proto in prototypes if proto.is_commercial_ready]
        results = [
            self._score_prototype(challenge=challenge, diagnostic=diagnostic, prototype=proto)
            for proto in eligible
        ]
        results.sort(key=lambda item: (-item.fit_score, item.payback_months))
        return results[:limit]

    def _score_prototype(
        self,
        *,
        challenge: FactoryChallenge,
        diagnostic: RECPDiagnostic,
        prototype: ResearchPrototype,
    ) -> MatchResult:
        challenge_tags = set(challenge.extracted_tags)
        proto_tags = set(prototype.capability_tags)
        matched_tags = sorted(challenge_tags & proto_tags)

        tag_score = self._compute_tag_score(matched_tags, challenge_tags)
        sector_score = (
            self.DIRECT_SECTOR_SCORE
            if challenge.sector in prototype.sectors
            else self.CROSS_SECTOR_SCORE
        )

        projected_annual_savings = (
            diagnostic.excess_energy_loss_ngn * prototype.energy_gain_ratio
        ) + (diagnostic.annual_scrap_loss_ngn * prototype.scrap_reduction_ratio)

        monthly_savings = projected_annual_savings / 12.0
        payback_months = (
            prototype.pilot_cost_ngn / monthly_savings if monthly_savings > 0 else 99.0
        )

        payback_score = max(4.0, min(20.0, 20.0 - 1.1 * payback_months))
        fit_score = min(self.MAX_FIT_SCORE, tag_score + sector_score + payback_score)

        rationale = self._build_rationale(
            prototype=prototype,
            matched_tags=matched_tags,
            payback_months=payback_months,
            sector_aligned=challenge.sector in prototype.sectors,
        )

        return MatchResult(
            prototype=prototype,
            fit_score=round(fit_score, 1),
            tag_score=round(tag_score, 1),
            sector_score=round(sector_score, 1),
            payback_score=round(payback_score, 1),
            matched_tags=matched_tags,
            projected_annual_savings_ngn=round(projected_annual_savings, 2),
            payback_months=round(payback_months, 2),
            match_rationale=rationale,
        )

    def _compute_tag_score(self, matched_tags: list[str], challenge_tags: set[str]) -> float:
        if not challenge_tags:
            return 0.0
        ratio = len(matched_tags) / len(challenge_tags)
        return min(self.MAX_TAG_SCORE, ratio * self.MAX_TAG_SCORE)

    def _build_rationale(
        self,
        *,
        prototype: ResearchPrototype,
        matched_tags: list[str],
        payback_months: float,
        sector_aligned: bool,
    ) -> str:
        drivers = ", ".join(matched_tags) if matched_tags else "general plant efficiency"
        sector_note = "direct sector fit" if sector_aligned else "cross-sector applicability"
        return (
            f"TRL {prototype.trl_level} (Ethics Cleared) with {sector_note}; targets {drivers} "
            f"for {prototype.energy_gain_ratio * 100:.0f}% energy leak capture and "
            f"{prototype.scrap_reduction_ratio * 100:.0f}% scrap reduction "
            f"({payback_months:.1f}-month payback)."
        )
