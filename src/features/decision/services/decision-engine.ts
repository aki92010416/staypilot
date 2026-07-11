import type { DecisionCandidate, DecisionReason, DecisionResult } from "../types/decision.types";

// Rule 1: highest Borda score wins.
// Rule 2: if tied, higher rating wins.
// Rule 3: if still tied, lower totalPrice wins.
export function decideWinner(candidates: DecisionCandidate[]): DecisionResult {
  const finalRanking = [...candidates]
    .sort((a, b) => b.score - a.score || b.rating - a.rating || a.totalPrice - b.totalPrice)
    .map(({ propertyId, score }) => ({ propertyId, score }));

  const topScore = Math.max(...candidates.map((candidate) => candidate.score));
  const scoreLeaders = candidates.filter((candidate) => candidate.score === topScore);

  let winners = scoreLeaders;
  let decisionReason: DecisionReason = "highest_score";

  if (winners.length > 1) {
    const topRating = Math.max(...winners.map((candidate) => candidate.rating));
    winners = winners.filter((candidate) => candidate.rating === topRating);
    decisionReason = "higher_rating";
  }

  if (winners.length > 1) {
    const lowestPrice = Math.min(...winners.map((candidate) => candidate.totalPrice));
    winners = winners.filter((candidate) => candidate.totalPrice === lowestPrice);
    decisionReason = "lower_price";
  }

  return {
    winnerPropertyId: winners[0].propertyId,
    finalRanking,
    decisionReason,
  };
}
