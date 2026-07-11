import { notFound } from "next/navigation";
import { CompareView, mockComparisonRepository } from "@/features/comparison";
import { mockPropertyRepository } from "@/features/property";
import { mockTrip } from "@/features/trip";

interface ComparePageProps {
  params: Promise<{ tripId: string }>;
}

export default async function ComparePage({ params }: ComparePageProps) {
  const { tripId } = await params;

  if (tripId !== mockTrip.id) {
    notFound();
  }

  const comparison = await mockComparisonRepository.getByTripId(tripId);

  if (!comparison) {
    notFound();
  }

  const results = await Promise.all(
    comparison.propertyIds.map((id) => mockPropertyRepository.getById(id))
  );
  const properties = results.filter((property) => property !== null);

  return <CompareView tripId={mockTrip.id} tripName={mockTrip.name} properties={properties} />;
}
