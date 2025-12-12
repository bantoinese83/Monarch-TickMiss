import React, { useState } from "react";
import { View, Text, StyleSheet, ActivityIndicator, Alert } from "react-native";
import { ScreenContainer } from "../../components/ui/ScreenContainer";
import { Button } from "../../components/ui/Button";
import { TextInput } from "../../components/ui/TextInput";
import { useRegion } from "../../hooks/useRegion";
import { getCurrentLocationInfo } from "../../utils/location";
import { Ionicons } from "@expo/vector-icons";
import { colors } from "../../theme/colors";
import { typography } from "../../theme/typography";

interface RegionSelectScreenProps {
  navigation: any;
}

export function RegionSelectScreen({ navigation }: RegionSelectScreenProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [isGettingLocation, setIsGettingLocation] = useState(false);
  const { searchRegions, selectRegion, isSearching, searchResults } = useRegion();

  const handleSearch = async () => {
    if (searchQuery.trim()) {
      await searchRegions(searchQuery);
    }
  };

  const handleSelectRegion = async (region: any) => {
    await selectRegion(region);
    navigation.navigate("Disclaimer");
  };

  const handleUseCurrentLocation = async () => {
    setIsGettingLocation(true);
    try {
      // Get coordinates first
      const { getCurrentLocation } = await import("../../utils/location");
      const coordinates = await getCurrentLocation();
      
      // Try to reverse geocode, but don't fail if it doesn't work
      let locationInfo;
      try {
        const { getCurrentLocationInfo } = await import("../../utils/location");
        locationInfo = await getCurrentLocationInfo();
      } catch (geocodeError) {
        // If reverse geocoding fails, we can still try to search by coordinates
        // or just show a message to search manually
        console.warn("Reverse geocoding failed, but location was obtained");
        Alert.alert(
          "Location Detected",
          "We got your location but couldn't determine the address. Please search for your city or state manually.",
          [{ text: "OK" }]
        );
        setIsGettingLocation(false);
        return;
      }
      
      // Build search query from location info
      const queryParts: string[] = [];
      if (locationInfo.city) queryParts.push(locationInfo.city);
      if (locationInfo.state) queryParts.push(locationInfo.state);
      if (locationInfo.country) queryParts.push(locationInfo.country);
      
      const locationQuery = queryParts.join(", ");
      
      if (locationQuery) {
        setSearchQuery(locationQuery);
        const results = await searchRegions(locationQuery);
        
        if (results && results.length > 0) {
          // Auto-select the first matching region
          await handleSelectRegion(results[0]);
        } else {
          Alert.alert(
            "Region Not Found",
            `We couldn't find a matching region for ${locationQuery}. Please search manually.`,
            [{ text: "OK" }]
          );
        }
      } else {
        Alert.alert(
          "Location Error",
          "Could not determine your location. Please search manually.",
          [{ text: "OK" }]
        );
      }
    } catch (error: any) {
      console.error("Location error:", error);
      Alert.alert(
        "Location Error",
        error.message || "Failed to get your location. Please search manually.",
        [{ text: "OK" }]
      );
    } finally {
      setIsGettingLocation(false);
    }
  };

  return (
    <ScreenContainer scrollable>
      <Text style={styles.title}>Select Your Region</Text>
      <Text style={styles.description}>
        Choose the jurisdiction where you received your ticket
      </Text>

      <View style={styles.searchContainer}>
        <View style={styles.searchInputWrapper}>
          <Ionicons 
            name="search-outline" 
            size={20} 
            color={colors.textSecondary} 
            style={styles.searchIcon}
          />
          <TextInput
            label="Search by city or state"
            value={searchQuery}
            onChangeText={setSearchQuery}
            placeholder="e.g., Columbus, OH"
            inputStyle={styles.searchInput}
          />
        </View>
        <Button
          title="Search"
          onPress={handleSearch}
          variant="primary"
          disabled={!searchQuery.trim()}
        />
      </View>

      {isSearching && (
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color="#007AFF" />
        </View>
      )}

      {searchResults && searchResults.length > 0 && (
        <View style={styles.resultsContainer}>
          {searchResults.map((region) => (
            <View key={region.id} style={styles.regionCard}>
              <Ionicons name="location" size={20} color={colors.primary} />
              <Button
                title={region.name}
                onPress={() => handleSelectRegion(region)}
                variant="outline"
                style={styles.regionButton}
              />
            </View>
          ))}
        </View>
      )}

      {searchResults && searchResults.length === 0 && (
        <Text style={styles.noResults}>No regions found. Try a different search.</Text>
      )}

      <View style={styles.quickSelect}>
        <Text style={styles.quickSelectTitle}>Quick Select</Text>
        <View style={styles.locationButtonContainer}>
          <Ionicons 
            name="location-outline" 
            size={20} 
            color={colors.primary} 
            style={styles.locationIcon}
          />
          <Button
            title="Use Current Location"
            onPress={handleUseCurrentLocation}
            variant="secondary"
            style={styles.quickButton}
            loading={isGettingLocation}
            disabled={isGettingLocation}
          />
        </View>
        {isGettingLocation && (
          <View style={styles.locationStatusContainer}>
            <ActivityIndicator size="small" color={colors.primary} />
            <Text style={styles.locationStatus}>Getting your location...</Text>
          </View>
        )}
      </View>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  title: {
    ...typography.h2,
    marginBottom: 8,
    color: colors.textPrimary,
  },
  description: {
    ...typography.body,
    color: colors.textSecondary,
    marginBottom: 24,
  },
  searchContainer: {
    marginBottom: 24,
  },
  searchInputWrapper: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 16,
  },
  searchIcon: {
    position: "absolute",
    left: 16,
    zIndex: 1,
  },
  searchInput: {
    paddingLeft: 48,
  } as any,
  loadingContainer: {
    padding: 40,
    alignItems: "center",
  },
  resultsContainer: {
    gap: 12,
    marginBottom: 24,
  },
  regionCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: colors.surface,
    padding: 12,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.borderLight,
    marginBottom: 8,
  },
  regionButton: {
    flex: 1,
    marginLeft: 12,
  },
  noResults: {
    textAlign: "center",
    color: colors.textTertiary,
    ...typography.bodySmall,
    marginBottom: 24,
  },
  quickSelect: {
    marginTop: 24,
    backgroundColor: colors.surface,
    padding: 20,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: colors.borderLight,
  },
  quickSelectTitle: {
    ...typography.label,
    marginBottom: 12,
    color: colors.textPrimary,
  },
  locationButtonContainer: {
    flexDirection: "row",
    alignItems: "center",
  },
  locationIcon: {
    position: "absolute",
    left: 16,
    zIndex: 1,
  },
  quickButton: {
    flex: 1,
    marginLeft: 40,
  },
  locationStatusContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    marginTop: 12,
    gap: 8,
  },
  locationStatus: {
    ...typography.bodySmall,
    color: colors.primary,
  },
});

