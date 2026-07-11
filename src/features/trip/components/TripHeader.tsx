import { CalendarDays, MapPin, Users } from "lucide-react";
import { formatDateRange, pluralize } from "@/shared/lib/format";
import type { TripData } from "../types/trip.types";

type TripHeaderProps = Pick<
  TripData,
  "name" | "destination" | "startDate" | "endDate" | "guestCount"
>;

export function TripHeader({ name, destination, startDate, endDate, guestCount }: TripHeaderProps) {
  return (
    <header className="flex flex-col gap-1">
      <h1 className="text-3xl font-bold tracking-tight">{name}</h1>
      <p className="text-muted-foreground flex items-center gap-1.5">
        <MapPin className="size-4" aria-hidden="true" />
        <span>{destination}</span>
      </p>
      <p className="text-muted-foreground flex items-center gap-1.5">
        <CalendarDays className="size-4" aria-hidden="true" />
        <span>{formatDateRange(startDate, endDate)}</span>
      </p>
      <p className="text-muted-foreground flex items-center gap-1.5">
        <Users className="size-4" aria-hidden="true" />
        <span>{pluralize(guestCount, "traveler")}</span>
      </p>
    </header>
  );
}
