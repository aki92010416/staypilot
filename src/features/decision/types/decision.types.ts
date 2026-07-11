export type DecisionReason = "highest_score" | "higher_rating" | "lower_price";

// Structural mirror of the voting feature's VotingResult — the decision feature
// must not import from @/features/voting (Architecture Freeze v1.0).
export interface DecisionRankingEntry {
  propertyId: string;
  score: number;
}

// Input the engine needs to apply the tie-breaker rules. The app route composes
// this from voting results and property data.
export interface DecisionCandidate {
  propertyId: string;
  score: number;
  rating: number;
  totalPrice: number;
}

export interface DecisionResult {
  winnerPropertyId: string;
  finalRanking: DecisionRankingEntry[];
  decisionReason: DecisionReason;
}
