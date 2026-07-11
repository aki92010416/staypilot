import type { CompareProperty } from "../types/comparison.types";
import { CompareHeader } from "./CompareHeader";
import { CompareTable } from "./CompareTable";

interface CompareViewProps {
  tripId: string;
  tripName: string;
  properties: CompareProperty[];
}

export function CompareView({ tripId, tripName, properties }: CompareViewProps) {
  return (
    <article className="mx-auto flex w-full max-w-5xl flex-col gap-8 px-4 py-8">
      <CompareHeader tripId={tripId} tripName={tripName} propertyCount={properties.length} />
      <CompareTable properties={properties} />
    </article>
  );
}
