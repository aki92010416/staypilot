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
  { label: "平台", render: (property) => capitalize(property.platform) },
  {
    label: "評分",
    render: (property) =>
      property.rating === null
        ? "未提供"
        : property.reviewCount === null
          ? `${property.rating}`
          : `${property.rating}（${property.reviewCount} 則評價）`,
  },
  { label: "總價格", render: (property) => formatPrice(property.totalPrice) },
  { label: "每人價格", render: (property) => formatPrice(property.pricePerPerson) },
  { label: "入住人數", render: (property) => `${property.guestCount} 人` },
  {
    label: "臥室",
    render: (property) => (property.bedrooms === null ? "未提供" : `${property.bedrooms} 間`),
  },
  {
    label: "床位",
    render: (property) => (property.beds === null ? "未提供" : `${property.beds} 張`),
  },
  {
    label: "衛浴",
    render: (property) => (property.bathrooms === null ? "未提供" : `${property.bathrooms} 間`),
  },
  { label: "最近車站", render: (property) => property.stationName },
  { label: "步行時間", render: (property) => `${property.walkingMinutes} 分鐘` },
  { label: "入住時間", render: (property) => property.checkInTime },
  { label: "退房時間", render: (property) => property.checkOutTime },
  { label: "位置", render: (property) => property.location },
  {
    label: "設施",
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
  "text-muted-foreground bg-background sticky left-0 w-40 min-w-32 border-b py-3 pr-4 text-left align-top text-sm font-medium";
const valueCellClass = "min-w-44 border-b py-3 pr-4 align-top text-sm";

export function CompareTable({ properties }: CompareTableProps) {
  return (
    <>
      {/* Desktop: side-by-side comparison columns; scrolls horizontally inside this container */}
      <div className="hidden overflow-x-auto md:block">
        <table className="w-full border-collapse">
          <caption className="sr-only">住宿比較表</caption>
          <tbody>
            <tr>
              <th scope="row" className={labelCellClass}>
                封面照片
              </th>
              {properties.map((property) => (
                <td key={property.id} className={valueCellClass}>
                  <CoverImageLink property={property} />
                </td>
              ))}
            </tr>
            <tr>
              <th scope="row" className={labelCellClass}>
                房源名稱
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
