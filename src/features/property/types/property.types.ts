export type Platform = "airbnb";

export const PLATFORM_LABELS: Record<Platform, string> = {
  airbnb: "Airbnb",
};

export interface PropertyCardProps {
  id: string;
  platform: Platform;
  name: string;
  coverImage: string;
  rating: number;
  reviewCount: number;
  totalPrice: number;
  pricePerPerson: number;
  guestCount: number;
  bedrooms: number;
  beds: number;
  bathrooms: number;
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
