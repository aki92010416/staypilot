import { Banknote, Bed, BedDouble, ShowerHead, Star, TrainFront, User, Users } from "lucide-react";
import { CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { formatPrice, pluralize } from "@/shared/lib/format";
import { PLATFORM_LABELS, type PropertyCardProps } from "../types/property.types";

type PropertyInfoProps = Omit<PropertyCardProps, "id" | "coverImage">;

export function PropertyInfo({
  name,
  platform,
  rating,
  reviewCount,
  totalPrice,
  pricePerPerson,
  guestCount,
  bedrooms,
  beds,
  bathrooms,
  stationName,
  walkingMinutes,
}: PropertyInfoProps) {
  const rows = [
    { icon: Banknote, label: formatPrice(totalPrice) },
    { icon: User, label: `${formatPrice(pricePerPerson)} / person` },
    { icon: Users, label: pluralize(guestCount, "Guest") },
    { icon: BedDouble, label: pluralize(bedrooms, "Bedroom") },
    { icon: Bed, label: pluralize(beds, "Bed") },
    { icon: ShowerHead, label: pluralize(bathrooms, "Bathroom") },
    { icon: TrainFront, label: `${stationName} · ${walkingMinutes} min walk` },
  ];

  return (
    <>
      <CardHeader>
        <CardTitle>{name}</CardTitle>
        <CardDescription>{PLATFORM_LABELS[platform]}</CardDescription>
      </CardHeader>
      <CardContent>
        <ul className="flex flex-col gap-2">
          <li className="flex items-center gap-2">
            <Star className="size-4 fill-amber-400 text-amber-400" aria-hidden="true" />
            <span className="font-medium">{rating}</span>
            <span className="text-muted-foreground">({reviewCount})</span>
          </li>
          {rows.map(({ icon: Icon, label }) => (
            <li key={label} className="flex items-center gap-2">
              <Icon className="text-muted-foreground size-4" aria-hidden="true" />
              <span>{label}</span>
            </li>
          ))}
        </ul>
      </CardContent>
    </>
  );
}
