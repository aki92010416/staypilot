// Public API of the voting feature. Re-export everything consumers may use.
export { VotingView } from "./components/VotingView";
export { mockVotingRepository } from "./repositories/mock-voting.repository";
export type { VotingRepository } from "./repositories/voting.repository";
export type { RankingVote, Voter, VotingResult } from "./types/voting.types";
