import * as Location from "expo-location";

export interface LocationCoordinates {
  latitude: number;
  longitude: number;
}

export interface LocationInfo {
  city?: string;
  state?: string;
  country?: string;
  address?: string;
}

/**
 * Request location permissions and get current location
 */
export async function getCurrentLocation(): Promise<LocationCoordinates> {
  // Request permissions
  const { status } = await Location.requestForegroundPermissionsAsync();
  
  if (status !== "granted") {
    throw new Error("Location permission denied. Please enable location access in settings.");
  }

  // Get current position
  const location = await Location.getCurrentPositionAsync({
    accuracy: Location.Accuracy.Balanced,
  });

  return {
    latitude: location.coords.latitude,
    longitude: location.coords.longitude,
  };
}

/**
 * Reverse geocode coordinates to get address information
 */
export async function reverseGeocode(
  coordinates: LocationCoordinates
): Promise<LocationInfo> {
  try {
    const addresses = await Location.reverseGeocodeAsync(coordinates);
    
    if (addresses.length === 0) {
      throw new Error("Could not determine location from coordinates");
    }

    const address = addresses[0];
    
    return {
      city: address.city || undefined,
      state: address.region || undefined,
      country: address.country || undefined,
      address: [
        address.street,
        address.city,
        address.region,
        address.country,
      ]
        .filter((item): item is string => item !== null && item !== undefined)
        .join(", "),
    };
  } catch (error: any) {
    console.error("Reverse geocoding error:", error);
    // If reverse geocoding fails, we can still use coordinates to search
    // Return minimal info so user can still proceed
    throw new Error("Could not get address details. Please search manually.");
  }
}

/**
 * Get current location and reverse geocode it
 */
export async function getCurrentLocationInfo(): Promise<LocationInfo> {
  const coordinates = await getCurrentLocation();
  return await reverseGeocode(coordinates);
}

