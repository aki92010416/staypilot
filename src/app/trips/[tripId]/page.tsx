import { notFound } from "next/navigation";
import { PropertyCard, mockPropertyRepository } from "@/features/property";
import { TripDashboard, mockTrip } from "@/features/trip";

interface TripDashboardPageProps {
  params: Promise<{ tripId: string }>;
}

export default async function TripDashboardPage({ params }: TripDashboardPageProps) {
  const { tripId } = await params;

  if (tripId !== mockTrip.id) {
    notFound();
  }

  const results = await Promise.all(
    mockTrip.propertyIds.map((id) => mockPropertyRepository.getById(id))
  );
  const properties = results.filter((property) => property !== null);

  return (
    <TripDashboard trip={mockTrip} propertyCount={properties.length}>
      {properties.map((property) => (
        <PropertyCard key={property.id} {...property} />
      ))}
    </TripDashboard>
  );
}
