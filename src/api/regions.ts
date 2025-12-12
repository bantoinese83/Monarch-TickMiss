import { apiClient } from "./client";
import { Region } from "../types/models";

export async function searchRegions(query: string): Promise<Region[]> {
  return apiClient.get<Region[]>(`/regions?query=${encodeURIComponent(query)}`);
}

export async function getRegion(regionId: string): Promise<Region> {
  return apiClient.get<Region>(`/regions/${regionId}`);
}

export async function getRegionTemplates(
  regionId: string,
  ticketType: "parking" | "traffic_minor" | "other"
): Promise<any[]> {
  return apiClient.get<any[]>(
    `/regions/${regionId}/templates?ticketType=${ticketType}`
  );
}

