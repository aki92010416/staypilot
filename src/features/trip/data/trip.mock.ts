import type { TripData } from "../types/trip.types";

export const mockTrip = {
  id: "kyoto-new-year",
  name: "Kyoto New Year Trip",
  destination: "Kyoto, Japan",
  startDate: "2026-12-27",
  endDate: "2027-01-04",
  guestCount: 4,
  propertyIds: ["kyoto-apartment", "gion-townhouse"],
} satisfies TripData;
