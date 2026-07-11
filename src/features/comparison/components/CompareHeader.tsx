import { BackToTripLink } from "@/components/layout/BackToTripLink";

interface CompareHeaderProps {
  tripId: string;
  tripName: string;
  propertyCount: number;
}

export function CompareHeader({ tripId, tripName, propertyCount }: CompareHeaderProps) {
  return (
    <header className="flex flex-col gap-1">
      <BackToTripLink tripId={tripId} className="mb-1 self-start" />
      <h1 className="text-3xl font-bold tracking-tight">比較住宿</h1>
      <p className="text-muted-foreground">{tripName}</p>
      <p className="text-muted-foreground">{propertyCount} 間房源</p>
    </header>
  );
}
