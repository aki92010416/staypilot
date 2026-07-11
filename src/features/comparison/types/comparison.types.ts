export interface ComparisonData {
  id: string;
  tripId: string;
  propertyIds: string[];
}

// Internal shape the Compare UI renders. Structurally compatible with the property
// feature's PropertyDetailData so the app route can pass resolved properties directly
// without this feature importing from @/features/property (Architecture Freeze v1.0).
export interface CompareProperty {
  id: string;
  platform: string;
  name: string;
  coverImage: string;
  /** null = not provided by the data source (displayed as 未提供). */
  rating: number | null;
  reviewCount: number | null;
  totalPrice: number;
  pricePerPerson: number;
  guestCount: number;
  bedrooms: number | null;
  beds: number | null;
  bathrooms: number | null;
  stationName: string;
  walkingMinutes: number;
  location: string;
  checkInTime: string;
  checkOutTime: string;
  amenities: string[];
}
