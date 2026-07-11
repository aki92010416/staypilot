import { Bed, BedDouble, LogIn, LogOut, ShowerHead, TrainFront, Users } from "lucide-react";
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
    { icon: Users, label: `可住 ${guestCount} 人` },
    { icon: BedDouble, label: bedrooms === null ? "臥室 未提供" : `${bedrooms} 間臥室` },
    { icon: Bed, label: beds === null ? "床位 未提供" : `${beds} 張床` },
    { icon: ShowerHead, label: bathrooms === null ? "衛浴 未提供" : `${bathrooms} 間衛浴` },
    { icon: TrainFront, label: `${stationName} · 步行 ${walkingMinutes} 分鐘` },
    { icon: LogIn, label: `入住時間 · ${checkInTime}` },
    { icon: LogOut, label: `退房時間 · ${checkOutTime}` },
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
