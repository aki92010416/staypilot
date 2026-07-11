// Public API of the decision feature. Re-export everything consumers may use.
export { DecisionView } from "./components/DecisionView";
export { decideWinner } from "./services/decision-engine";
export type { DecisionCandidate, DecisionReason, DecisionResult } from "./types/decision.types";
