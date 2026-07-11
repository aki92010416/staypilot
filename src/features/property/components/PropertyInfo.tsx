import { Banknote, Bed, BedDouble, ShowerHead, Star, TrainFront, User, Users } from "lucide-react";
import { CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { formatPrice } from "@/shared/lib/format";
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
    { icon: User, label: `${formatPrice(pricePerPerson)} / 人` },
    { icon: Users, label: `可住 ${guestCount} 人` },
    { icon: BedDouble, label: bedrooms === null ? "臥室 未提供" : `${bedrooms} 間臥室` },
    { icon: Bed, label: beds === null ? "床位 未提供" : `${beds} 張床` },
    { icon: ShowerHead, label: bathrooms === null ? "衛浴 未提供" : `${bathrooms} 間衛浴` },
    { icon: TrainFront, label: `${stationName} · 步行 ${walkingMinutes} 分鐘` },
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
            <span className="font-medium">{rating ?? "未提供"}</span>
            {reviewCount !== null && <span className="text-muted-foreground">({reviewCount})</span>}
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
