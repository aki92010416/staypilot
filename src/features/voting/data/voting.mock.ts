import type { RankingVote, Voter } from "../types/voting.types";

export const mockVotingTripId = "kyoto-new-year";

export const mockVoters = [
  { id: "aki", name: "Aki" },
  { id: "lynn", name: "Lynn" },
  { id: "sam", name: "Sam" },
  { id: "honda", name: "Honda" },
] satisfies readonly Voter[];

export const mockVotes = [
  { voterId: "aki", rankings: ["kyoto-apartment", "gion-townhouse"] },
  { voterId: "lynn", rankings: ["kyoto-apartment", "gion-townhouse"] },
  { voterId: "sam", rankings: ["gion-townhouse", "kyoto-apartment"] },
  { voterId: "honda", rankings: ["kyoto-apartment", "gion-townhouse"] },
] satisfies readonly RankingVote[];
