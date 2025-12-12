import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { searchRegions, getRegion } from "../api/regions";
import { Region } from "../types/models";
import { storage } from "../utils/storage";

const SELECTED_REGION_KEY = "selected_region";

export function useRegion() {
  const queryClient = useQueryClient();

  const { data: selectedRegion } = useQuery({
    queryKey: ["selectedRegion"],
    queryFn: async () => {
      const stored = await storage.get<Region>(SELECTED_REGION_KEY);
      if (stored) {
        return stored;
      }
      return null;
    },
    staleTime: Infinity,
  });

  const searchMutation = useMutation({
    mutationFn: searchRegions,
  });

  const selectRegionMutation = useMutation({
    mutationFn: async (region: Region) => {
      await storage.set(SELECTED_REGION_KEY, region);
      queryClient.setQueryData(["selectedRegion"], region);
      return region;
    },
  });

  return {
    selectedRegion,
    searchRegions: searchMutation.mutateAsync,
    selectRegion: selectRegionMutation.mutateAsync,
    isSearching: searchMutation.isPending,
    searchResults: searchMutation.data,
  };
}

export function useRegionDetails(regionId: string | null) {
  return useQuery({
    queryKey: ["region", regionId],
    queryFn: () => getRegion(regionId!),
    enabled: !!regionId,
  });
}

