interface VotingHeaderProps {
  tripName: string;
}

export function VotingHeader({ tripName }: VotingHeaderProps) {
  return (
    <header>
      <h1 className="text-3xl font-bold tracking-tight">{tripName}</h1>
    </header>
  );
}
