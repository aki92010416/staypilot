import { Star } from "lucide-react";
import { PLATFORM_LABELS, type PropertyDetailData } from "../types/property.types";

type PropertyDetailHeaderProps = Pick<
  PropertyDetailData,
  "name" | "platform" | "location" | "rating" | "reviewCount"
>;

export function PropertyDetailHeader({
  name,
  platform,
  location,
  rating,
  reviewCount,
}: PropertyDetailHeaderProps) {
  return (
    <header className="flex flex-col gap-1">
      <h1 className="text-3xl font-bold tracking-tight">{name}</h1>
      <p className="text-muted-foreground">
        {PLATFORM_LABELS[platform]} · {location}
      </p>
      <p className="flex items-center gap-1.5">
        <Star className="size-4 fill-amber-400 text-amber-400" aria-hidden="true" />
        <span className="font-medium">{rating ?? "未提供"}</span>
        {reviewCount !== null && (
          <span className="text-muted-foreground">· {reviewCount} 則評價</span>
        )}
      </p>
    </header>
  );
}
