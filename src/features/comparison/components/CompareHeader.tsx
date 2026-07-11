import Link from "next/link";
import { pluralize } from "@/shared/lib/format";

interface CompareHeaderProps {
  tripId: string;
  tripName: string;
  propertyCount: number;
}

export function CompareHeader({ tripId, tripName, propertyCount }: CompareHeaderProps) {
  return (
    <header className="flex flex-col gap-1">
      <h1 className="text-3xl font-bold tracking-tight">Compare accommodation</h1>
      <p className="text-muted-foreground">{tripName}</p>
      <p className="text-muted-foreground">{pluralize(propertyCount, "property", "properties")}</p>
      <Link
        href={`/trips/${tripId}`}
        className="mt-1 self-start text-sm underline underline-offset-4 hover:no-underline"
      >
        Back to trip
      </Link>
    </header>
  );
}
