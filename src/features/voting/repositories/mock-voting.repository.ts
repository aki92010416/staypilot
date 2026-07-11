import { mockVoters, mockVotes, mockVotingTripId } from "../data/voting.mock";
import type { RankingVote, VotingResult } from "../types/voting.types";
import type { VotingRepository } from "./voting.repository";

// Borda Count: with n ranked properties, first place earns n points, last place 1.
function calculateBordaScores(votes: readonly RankingVote[]): VotingResult[] {
  const scores = new Map<string, number>();

  for (const vote of votes) {
    const count = vote.rankings.length;
    vote.rankings.forEach((propertyId, index) => {
      scores.set(propertyId, (scores.get(propertyId) ?? 0) + (count - index));
    });
  }

  return [...scores.entries()]
    .map(([propertyId, score]) => ({ propertyId, score }))
    .sort((a, b) => b.score - a.score);
}

export const mockVotingRepository: VotingRepository = {
  async getVoters(tripId) {
    return tripId === mockVotingTripId ? [...mockVoters] : [];
  },

  async getVotes(tripId) {
    return tripId === mockVotingTripId ? [...mockVotes] : [];
  },

  async getResults(tripId) {
    return tripId === mockVotingTripId ? calculateBordaScores(mockVotes) : [];
  },
};
