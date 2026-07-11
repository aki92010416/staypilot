import type { TripData } from "../types/trip.types";

export const mockTrip = {
  id: "kyoto-new-year",
  name: "京都跨年之旅",
  destination: "日本京都",
  startDate: "2026-12-27",
  endDate: "2027-01-04",
  guestCount: 4,
  propertyIds: [
    "kyoto-shaw-inn",
    "iwa-house",
    "inoue-fruit-shop",
    "kyotabi-villa",
    "wakayagi-inn",
    "kyoto-awata-hotel",
    "kurokawa-inn",
  ],
} satisfies TripData;
