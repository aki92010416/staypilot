import { notFound } from "next/navigation";
import { DecisionView, decideWinner } from "@/features/decision";
import { mockPropertyRepository } from "@/features/property";
import { mockTrip } from "@/features/trip";
import { mockVotingRepository } from "@/features/voting";

interface DecisionPageProps {
  params: Promise<{ tripId: string }>;
}

export default async function DecisionPage({ params }: DecisionPageProps) {
  const { tripId } = await params;

  if (tripId !== mockTrip.id) {
    notFound();
  }

  const results = await mockVotingRepository.getResults(tripId);

  // Winner selection and tie-break rules only run once at least one
  // completed ranking vote exists.
  if (results.length === 0) {
    return <DecisionView tripId={mockTrip.id} decision={null} />;
  }

  const resolved = await Promise.all(
    results.map(async (result) => ({
      result,
      property: await mockPropertyRepository.getById(result.propertyId),
    }))
  );
  const entries = resolved.flatMap(({ result, property }) =>
    property ? [{ result, property }] : []
  );

  const candidates = entries.map(({ result, property }) => ({
    propertyId: result.propertyId,
    score: result.score,
    rating: property.rating,
    totalPrice: property.totalPrice,
  }));
  const nameById = new Map(
    entries.map(({ result, property }) => [result.propertyId, property.name])
  );

  const decision = decideWinner(candidates);

  const ranking = decision.finalRanking.map((entry) => ({
    propertyId: entry.propertyId,
    propertyName: nameById.get(entry.propertyId) ?? entry.propertyId,
    score: entry.score,
  }));

  return (
    <DecisionView
      tripId={mockTrip.id}
      decision={{
        winnerName: nameById.get(decision.winnerPropertyId) ?? decision.winnerPropertyId,
        decisionReason: decision.decisionReason,
        ranking,
      }}
    />
  );
}
