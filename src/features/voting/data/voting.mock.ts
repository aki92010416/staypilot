import type { RankingVote, Voter } from "../types/voting.types";

export const mockVotingTripId = "kyoto-new-year";

// Voters from staypilot_airbnb.xlsx（四人投票 sheet）.
export const mockVoters = [
  { id: "aki", name: "Aki" },
  { id: "mao", name: "毛" },
  { id: "wu", name: "吳" },
  { id: "bo", name: "BO" },
] satisfies readonly Voter[];

// No voter in the workbook completed a full 7-property ranking:
// Aki and BO ranked only their top 3; 毛 and 吳 have no ranking data.
// Per the import rules, incomplete rankings are excluded and preferences
// are never invented — so there are currently no completed votes.
export const mockVotes: readonly RankingVote[] = [];
