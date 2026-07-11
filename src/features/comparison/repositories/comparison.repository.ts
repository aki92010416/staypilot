import type { ComparisonData } from "../types/comparison.types";

export interface ComparisonRepository {
  getByTripId(tripId: string): Promise<ComparisonData | null>;
}
