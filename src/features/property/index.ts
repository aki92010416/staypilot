// Public API of the property feature. Re-export everything consumers may use.
export { PropertyCard } from "./components/PropertyCard";
export { PropertyDetail } from "./components/PropertyDetail";
export { PropertyImportForm } from "./components/PropertyImportForm";
export { mockPropertyRepository } from "./repositories/mock-property.repository";
export type { PropertyRepository } from "./repositories/property.repository";
export type { Platform, PropertyCardProps, PropertyDetailData } from "./types/property.types";
