import { notFound } from "next/navigation";
import { mockPropertyRepository } from "@/features/property";
import { mockTrip } from "@/features/trip";
import { VotingView, mockVotingRepository } from "@/features/voting";

interface VotePageProps {
  params: Promise<{ tripId: string }>;
}

export default async function VotePage({ params }: VotePageProps) {
  const { tripId } = await params;

  if (tripId !== mockTrip.id) {
    notFound();
  }

  const [voters, votes, results] = await Promise.all([
    mockVotingRepository.getVoters(tripId),
    mockVotingRepository.getVotes(tripId),
    mockVotingRepository.getResults(tripId),
  ]);

  const voterStatuses = voters.map((voter) => ({
    voterId: voter.id,
    name: voter.name,
    completed: votes.some((vote) => vote.voterId === voter.id),
  }));

  const rows = await Promise.all(
    results.map(async (result) => {
      const property = await mockPropertyRepository.getById(result.propertyId);
      return {
        propertyId: result.propertyId,
        propertyName: property?.name ?? result.propertyId,
        score: result.score,
      };
    })
  );

  return (
    <VotingView
      tripId={mockTrip.id}
      tripName={mockTrip.name}
      voters={voterStatuses}
      results={rows}
    />
  );
}
