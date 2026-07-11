import type { ComparisonData } from "../types/comparison.types";

export const mockComparisons = [
  {
    id: "comparison-001",
    tripId: "kyoto-new-year",
    propertyIds: [
      "kyoto-shaw-inn",
      "iwa-house",
      "inoue-fruit-shop",
      "kyotabi-villa",
      "wakayagi-inn",
      "kyoto-awata-hotel",
      "kurokawa-inn",
    ],
  },
] satisfies readonly ComparisonData[];
