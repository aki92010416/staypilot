import type { PropertyDetailData } from "../types/property.types";

export interface PropertyRepository {
  getAll(): Promise<PropertyDetailData[]>;
  getById(id: string): Promise<PropertyDetailData | null>;
}
