import { mockProperties } from "../data/property.mock";
import type { PropertyRepository } from "./property.repository";

export const mockPropertyRepository: PropertyRepository = {
  async getAll() {
    return [...mockProperties];
  },

  async getById(id) {
    return mockProperties.find((property) => property.id === id) ?? null;
  },
};
