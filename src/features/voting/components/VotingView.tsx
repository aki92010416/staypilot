import { VotingHeader } from "./VotingHeader";
import { VotingResultTable, type VotingResultRow } from "./VotingResultTable";
import { VotingSummary } from "./VotingSummary";

interface VotingViewProps {
  tripName: string;
  voterCount: number;
  results: VotingResultRow[];
}

export function VotingView({ tripName, voterCount, results }: VotingViewProps) {
  return (
    <article className="mx-auto flex w-full max-w-3xl flex-col gap-6 px-4 py-8">
      <VotingHeader tripName={tripName} />
      <VotingSummary voterCount={voterCount} />
      <VotingResultTable results={results} />
    </article>
  );
}
