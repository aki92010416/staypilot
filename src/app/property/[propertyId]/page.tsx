import { notFound } from "next/navigation";
import { PropertyDetail, mockPropertyRepository } from "@/features/property";
import { mockTrip } from "@/features/trip";

interface PropertyDetailPageProps {
  params: Promise<{ propertyId: string }>;
}

export default async function PropertyDetailPage({ params }: PropertyDetailPageProps) {
  const { propertyId } = await params;
  const property = await mockPropertyRepository.getById(propertyId);

  if (!property) {
    notFound();
  }

  return <PropertyDetail property={property} backToTripId={mockTrip.id} />;
}
