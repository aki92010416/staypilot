export interface Voter {
  id: string;
  name: string;
}

export interface RankingVote {
  voterId: string;
  rankings: string[];
}

export interface VotingResult {
  propertyId: string;
  score: number;
}
