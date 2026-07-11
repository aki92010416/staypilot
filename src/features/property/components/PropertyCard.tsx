import Link from "next/link";
import { Card } from "@/components/ui/card";
import type { PropertyCardProps } from "../types/property.types";
import { PropertyImage } from "./PropertyImage";
import { PropertyInfo } from "./PropertyInfo";

export function PropertyCard({ id, coverImage, ...info }: PropertyCardProps) {
  return (
    <Link
      href={`/property/${id}`}
      className="focus-visible:ring-ring block w-full max-w-sm rounded-xl transition-shadow hover:shadow-md focus-visible:ring-2 focus-visible:outline-none"
    >
      <Card className="w-full pt-0">
        <PropertyImage src={coverImage} alt={info.name} />
        <PropertyInfo {...info} />
      </Card>
    </Link>
  );
}
