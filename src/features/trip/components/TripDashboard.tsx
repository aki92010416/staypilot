import type { ReactNode } from "react";
import type { TripData } from "../types/trip.types";
import { TripActions } from "./TripActions";
import { TripHeader } from "./TripHeader";
import { TripPropertySection } from "./TripPropertySection";
import { TripSummary } from "./TripSummary";

interface TripDashboardProps {
  trip: TripData;
  propertyCount: number;
  /** Property cards rendered by the app layer — the trip feature stays property-agnostic. */
  children: ReactNode;
}

const MS_PER_DAY = 86_400_000;

function countNights(startDate: string, endDate: string): number {
  return Math.round((Date.parse(endDate) - Date.parse(startDate)) / MS_PER_DAY);
}

export function TripDashboard({ trip, propertyCount, children }: TripDashboardProps) {
  const nights = countNights(trip.startDate, trip.endDate);

  return (
    <article className="mx-auto flex w-full max-w-5xl flex-col gap-8 px-4 py-8">
      <TripHeader
        name={trip.name}
        destination={trip.destination}
        startDate={trip.startDate}
        endDate={trip.endDate}
        guestCount={trip.guestCount}
      />
      <TripSummary nights={nights} travelers={trip.guestCount} propertyCount={propertyCount} />
      <TripActions tripId={trip.id} />
      <TripPropertySection>{children}</TripPropertySection>
    </article>
  );
}
