export type Platform = "airbnb";

export const PLATFORM_LABELS: Record<Platform, string> = {
  airbnb: "Airbnb",
};

export interface PropertyCardProps {
  id: string;
  platform: Platform;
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
}

export interface PropertyDetailData extends PropertyCardProps {
  location: string;
  description: string;
  checkInTime: string;
  checkOutTime: string;
  amenities: string[];
  sourceUrl: string;
}
