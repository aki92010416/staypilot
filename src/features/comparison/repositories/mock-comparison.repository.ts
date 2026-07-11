import { mockComparisons } from "../data/comparison.mock";
import type { ComparisonRepository } from "./comparison.repository";

export const mockComparisonRepository: ComparisonRepository = {
  async getByTripId(tripId) {
    return mockComparisons.find((comparison) => comparison.tripId === tripId) ?? null;
  },
};
