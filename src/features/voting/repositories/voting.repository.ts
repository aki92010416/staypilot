import type { RankingVote, Voter, VotingResult } from "../types/voting.types";

export interface VotingRepository {
  getVoters(tripId: string): Promise<Voter[]>;
  getVotes(tripId: string): Promise<RankingVote[]>;
  /** Borda Count results, sorted by score descending. */
  getResults(tripId: string): Promise<VotingResult[]>;
}
