import { Bed, BedDouble, LogIn, LogOut, ShowerHead, TrainFront, Users } from "lucide-react";
import { pluralize } from "@/shared/lib/format";
import type { PropertyDetailData } from "../types/property.types";

type PropertyFactsProps = Pick<
  PropertyDetailData,
  | "guestCount"
  | "bedrooms"
  | "beds"
  | "bathrooms"
  | "stationName"
  | "walkingMinutes"
  | "checkInTime"
  | "checkOutTime"
>;

export function PropertyFacts({
  guestCount,
  bedrooms,
  beds,
  bathrooms,
  stationName,
  walkingMinutes,
  checkInTime,
  checkOutTime,
}: PropertyFactsProps) {
  const facts = [
    { icon: Users, label: pluralize(guestCount, "Guest") },
    { icon: BedDouble, label: pluralize(bedrooms, "Bedroom") },
    { icon: Bed, label: pluralize(beds, "Bed") },
    { icon: ShowerHead, label: pluralize(bathrooms, "Bathroom") },
    { icon: TrainFront, label: `${stationName} · ${walkingMinutes} min walk` },
    { icon: LogIn, label: `Check-in · ${checkInTime}` },
    { icon: LogOut, label: `Check-out · ${checkOutTime}` },
  ];

  return (
    <section>
      <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2">
        {facts.map(({ icon: Icon, label }) => (
          <li key={label} className="flex items-center gap-2">
            <Icon className="text-muted-foreground size-4" aria-hidden="true" />
            <span>{label}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
