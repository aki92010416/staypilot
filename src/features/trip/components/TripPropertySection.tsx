import Link from "next/link";
import type { ReactNode } from "react";

interface TripPropertySectionProps {
  tripId: string;
  children: ReactNode;
}

export function TripPropertySection({ tripId, children }: TripPropertySectionProps) {
  return (
    <section>
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h2 className="text-lg font-semibold">Accommodation candidates</h2>
        <span className="flex gap-4">
          <Link
            href={`/trips/${tripId}/compare`}
            className="text-sm underline underline-offset-4 hover:no-underline"
          >
            Compare properties
          </Link>
          <Link
            href={`/trips/${tripId}/vote`}
            className="text-sm underline underline-offset-4 hover:no-underline"
          >
            Vote
          </Link>
          <Link
            href={`/trips/${tripId}/decision`}
            className="text-sm underline underline-offset-4 hover:no-underline"
          >
            Decision
          </Link>
        </span>
      </div>
      <p className="text-muted-foreground mt-1">
        Review the properties currently being considered for this trip.
      </p>
      <div className="mt-4 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">{children}</div>
    </section>
  );
}
