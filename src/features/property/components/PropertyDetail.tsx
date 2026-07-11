import { formatPrice } from "@/shared/lib/format";
import type { PropertyDetailData } from "../types/property.types";
import { PropertyAmenities } from "./PropertyAmenities";
import { PropertyDetailHeader } from "./PropertyDetailHeader";
import { PropertyFacts } from "./PropertyFacts";
import { PropertyImage } from "./PropertyImage";

interface PropertyDetailProps {
  property: PropertyDetailData;
}

export function PropertyDetail({ property }: PropertyDetailProps) {
  return (
    <article className="mx-auto flex w-full max-w-3xl flex-col gap-8 px-4 py-8">
      <PropertyDetailHeader
        name={property.name}
        platform={property.platform}
        location={property.location}
        rating={property.rating}
        reviewCount={property.reviewCount}
      />

      <div className="overflow-hidden rounded-xl">
        <PropertyImage src={property.coverImage} alt={property.name} />
      </div>

      <section>
        <p className="text-2xl font-semibold">
          {formatPrice(property.totalPrice)}{" "}
          <span className="text-muted-foreground text-base font-normal">total</span>
        </p>
        <p className="text-muted-foreground">{formatPrice(property.pricePerPerson)} per person</p>
      </section>

      <PropertyFacts
        guestCount={property.guestCount}
        bedrooms={property.bedrooms}
        beds={property.beds}
        bathrooms={property.bathrooms}
        stationName={property.stationName}
        walkingMinutes={property.walkingMinutes}
        checkInTime={property.checkInTime}
        checkOutTime={property.checkOutTime}
      />

      <section>
        <h2 className="text-lg font-semibold">Description</h2>
        <p className="text-muted-foreground mt-3">{property.description}</p>
      </section>

      <PropertyAmenities amenities={property.amenities} />

      <section>
        <a
          href={property.sourceUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="font-medium underline underline-offset-4 hover:no-underline"
        >
          View original listing
        </a>
      </section>
    </article>
  );
}
