import { pluralize } from "@/shared/lib/format";

interface VotingSummaryProps {
  voterCount: number;
}

export function VotingSummary({ voterCount }: VotingSummaryProps) {
  return <p className="text-muted-foreground">{pluralize(voterCount, "voter")}</p>;
}
