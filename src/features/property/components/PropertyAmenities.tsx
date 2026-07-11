import { Check } from "lucide-react";
import type { PropertyDetailData } from "../types/property.types";

type PropertyAmenitiesProps = Pick<PropertyDetailData, "amenities">;

export function PropertyAmenities({ amenities }: PropertyAmenitiesProps) {
  return (
    <section>
      <h2 className="text-lg font-semibold">Amenities</h2>
      <ul className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2 md:grid-cols-3">
        {amenities.map((amenity) => (
          <li key={amenity} className="flex items-center gap-2">
            <Check className="text-muted-foreground size-4" aria-hidden="true" />
            <span>{amenity}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
