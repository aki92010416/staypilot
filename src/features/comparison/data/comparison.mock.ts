import type { ComparisonData } from "../types/comparison.types";

export const mockComparisons = [
  {
    id: "comparison-001",
    tripId: "kyoto-new-year",
    propertyIds: ["kyoto-apartment", "gion-townhouse"],
  },
] satisfies readonly ComparisonData[];
