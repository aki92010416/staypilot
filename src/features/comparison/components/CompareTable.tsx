import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { capitalize, formatPrice } from "@/shared/lib/format";
import type { CompareProperty } from "../types/comparison.types";

interface CompareTableProps {
  properties: CompareProperty[];
}

interface CompareRow {
  label: string;
  render: (property: CompareProperty) => ReactNode;
}

const rows: CompareRow[] = [
  { label: "Platform", render: (property) => capitalize(property.platform) },
  { label: "Rating", render: (property) => `${property.rating} (${property.reviewCount})` },
  { label: "Total price", render: (property) => formatPrice(property.totalPrice) },
  { label: "Price per person", render: (property) => formatPrice(property.pricePerPerson) },
  { label: "Guests", render: (property) => property.guestCount },
  { label: "Bedrooms", render: (property) => property.bedrooms },
  { label: "Beds", render: (property) => property.beds },
  { label: "Bathrooms", render: (property) => property.bathrooms },
  { label: "Nearest station", render: (property) => property.stationName },
  { label: "Walking time", render: (property) => `${property.walkingMinutes} min` },
  { label: "Check-in", render: (property) => property.checkInTime },
  { label: "Check-out", render: (property) => property.checkOutTime },
  { label: "Location", render: (property) => property.location },
  {
    label: "Amenities",
    render: (property) => (
      <ul className="flex flex-col gap-1">
        {property.amenities.map((amenity) => (
          <li key={amenity}>{amenity}</li>
        ))}
      </ul>
    ),
  },
];

function CoverImageLink({ property }: { property: CompareProperty }) {
  return (
    <Link href={`/property/${property.id}`} className="block overflow-hidden rounded-lg">
      <div className="relative aspect-[3/2] w-full">
        <Image
          src={property.coverImage}
          alt={property.name}
          fill
          priority
          unoptimized
          className="object-cover"
          sizes="(max-width: 768px) 100vw, 400px"
        />
      </div>
    </Link>
  );
}

function PropertyNameLink({ property }: { property: CompareProperty }) {
  return (
    <Link
      href={`/property/${property.id}`}
      className="font-medium underline underline-offset-4 hover:no-underline"
    >
      {property.name}
    </Link>
  );
}

const labelCellClass =
  "text-muted-foreground w-40 border-b py-3 pr-4 text-left align-top text-sm font-medium";
const valueCellClass = "border-b py-3 pr-4 align-top text-sm";

export function CompareTable({ properties }: CompareTableProps) {
  return (
    <>
      {/* Desktop: side-by-side comparison columns */}
      <div className="hidden md:block">
        <table className="w-full border-collapse">
          <caption className="sr-only">Accommodation comparison</caption>
          <tbody>
            <tr>
              <th scope="row" className={labelCellClass}>
                Cover image
              </th>
              {properties.map((property) => (
                <td key={property.id} className={valueCellClass}>
                  <CoverImageLink property={property} />
                </td>
              ))}
            </tr>
            <tr>
              <th scope="row" className={labelCellClass}>
                Property name
              </th>
              {properties.map((property) => (
                <td key={property.id} className={valueCellClass}>
                  <PropertyNameLink property={property} />
                </td>
              ))}
            </tr>
            {rows.map(({ label, render }) => (
              <tr key={label}>
                <th scope="row" className={labelCellClass}>
                  {label}
                </th>
                {properties.map((property) => (
                  <td key={property.id} className={valueCellClass}>
                    {render(property)}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile: stacked per-property sections */}
      <div className="flex flex-col gap-10 md:hidden">
        {properties.map((property) => (
          <section key={property.id} className="flex flex-col gap-3">
            <CoverImageLink property={property} />
            <h2 className="text-lg font-semibold">
              <PropertyNameLink property={property} />
            </h2>
            <dl className="flex flex-col gap-2 text-sm">
              {rows.map(({ label, render }) => (
                <div key={label} className="grid grid-cols-[8.5rem_1fr] gap-2">
                  <dt className="text-muted-foreground">{label}</dt>
                  <dd>{render(property)}</dd>
                </div>
              ))}
            </dl>
          </section>
        ))}
      </div>
    </>
  );
}
