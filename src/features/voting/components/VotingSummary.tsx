interface VotingSummaryProps {
  voterCount: number;
}

export function VotingSummary({ voterCount }: VotingSummaryProps) {
  return <p className="text-muted-foreground">{voterCount} 位旅伴</p>;
}
