import { BackToTripLink } from "@/components/layout/BackToTripLink";
import { VotingHeader } from "./VotingHeader";
import { VotingResultTable, type VotingResultRow } from "./VotingResultTable";
import { VotingSummary } from "./VotingSummary";

export interface VoterStatus {
  voterId: string;
  name: string;
  completed: boolean;
}

interface VotingViewProps {
  tripId: string;
  tripName: string;
  voters: VoterStatus[];
  results: VotingResultRow[];
}

export function VotingView({ tripId, tripName, voters, results }: VotingViewProps) {
  return (
    <article className="mx-auto flex w-full max-w-3xl flex-col gap-6 px-4 py-8">
      <BackToTripLink tripId={tripId} className="self-start" />
      <VotingHeader tripName={tripName} />
      <VotingSummary voterCount={voters.length} />

      <section>
        <h2 className="text-lg font-semibold">投票狀態</h2>
        <ul className="mt-2 flex flex-col gap-1">
          {voters.map((voter) => (
            <li key={voter.voterId} className="text-muted-foreground">
              {voter.name}：{voter.completed ? "已完成" : "未完成"}
            </li>
          ))}
        </ul>
      </section>

      {results.length > 0 ? (
        <VotingResultTable results={results} />
      ) : (
        <p className="text-muted-foreground">尚無完成的排序投票</p>
      )}
    </article>
  );
}
