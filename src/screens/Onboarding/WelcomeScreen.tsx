import React, { useState } from "react";
import { View, Text, StyleSheet, TextInput as RNTextInput, TouchableOpacity, ActivityIndicator, Alert } from "react-native";
import { ScreenContainer } from "../../components/ui/ScreenContainer";
import { Button } from "../../components/ui/Button";
import { Logo } from "../../components/branding/Logo";
import { useRegion } from "../../hooks/useRegion";
import { getCurrentLocationInfo } from "../../utils/location";
import { colors } from "../../theme/colors";
import { typography } from "../../theme/typography";
import { spacing, layout } from "../../theme/spacing";
import { Ionicons } from "@expo/vector-icons";

interface WelcomeScreenProps {
  navigation: any;
}

export function WelcomeScreen({ navigation }: WelcomeScreenProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [isGettingLocation, setIsGettingLocation] = useState(false);
  const { searchRegions, selectRegion, isSearching, searchResults } = useRegion();

  const handleSearch = async () => {
    if (searchQuery.trim()) {
      const results = await searchRegions(searchQuery);
      if (results && results.length > 0) {
        await handleSelectRegion(results[0]);
      }
    }
  };

  const handleSelectRegion = async (region: any) => {
    await selectRegion(region);
    navigation.navigate("Disclaimer");
  };

  const handleUseCurrentLocation = async () => {
    setIsGettingLocation(true);
    try {
      const { getCurrentLocation } = await import("../../utils/location");
      await getCurrentLocation();
      
      let locationInfo;
      try {
        locationInfo = await getCurrentLocationInfo();
      } catch (geocodeError) {
        Alert.alert(
          "Location Detected",
          "We got your location but couldn't determine the address. Please search for your city or state manually.",
          [{ text: "OK" }]
        );
        setIsGettingLocation(false);
        return;
      }
      
      const queryParts: string[] = [];
      if (locationInfo.city) queryParts.push(locationInfo.city);
      if (locationInfo.state) queryParts.push(locationInfo.state);
      
      const locationQuery = queryParts.join(", ");
      
      if (locationQuery) {
        setSearchQuery(locationQuery);
        const results = await searchRegions(locationQuery);
        
        if (results && results.length > 0) {
          await handleSelectRegion(results[0]);
        } else {
          Alert.alert(
            "Region Not Found",
            `We couldn't find a matching region for ${locationQuery}. Please search manually.`,
            [{ text: "OK" }]
          );
        }
      }
    } catch (error: any) {
      Alert.alert(
        "Location Error",
        error.message || "Failed to get your location. Please search manually.",
        [{ text: "OK" }]
      );
    } finally {
      setIsGettingLocation(false);
    }
  };

  const footer = (
    <View style={styles.footerActions}>
      <Button
        title="Already have an account? Log in"
        onPress={() => navigation.navigate("Login")}
        variant="outline"
        style={styles.loginButton}
      />
    </View>
  );

  return (
    <ScreenContainer scrollable={false} footer={footer} safeArea={true}>
      <View style={styles.container}>
        <View style={styles.content}>
          <View style={styles.logoContainer}>
            <Logo size="large" showText={true} />
          </View>
          
          <Text style={styles.title}>Don't just pay that ticket</Text>
          <Text style={styles.subtitle}>
            Turn your ticket into a professional dispute letter in minutes
          </Text>
          
          {/* Search-First Hero */}
          <View style={styles.searchHero}>
            <View style={styles.searchContainer}>
              <Ionicons 
                name="search-outline" 
                size={24} 
                color={colors.textSecondary} 
                style={styles.searchIcon}
              />
              <RNTextInput
                style={styles.searchInput}
                placeholder="Search by city or state (e.g., Columbus, OH)"
                placeholderTextColor={colors.textSecondary}
                value={searchQuery}
                onChangeText={setSearchQuery}
                onSubmitEditing={handleSearch}
                returnKeyType="search"
                autoCapitalize="words"
              />
              {searchQuery.length > 0 && (
                <TouchableOpacity 
                  onPress={() => setSearchQuery("")}
                  style={styles.clearButton}
                >
                  <Ionicons name="close-circle" size={20} color={colors.textSecondary} />
                </TouchableOpacity>
              )}
            </View>
            
            <Button
              title={isSearching ? "Searching..." : "Search"}
              onPress={handleSearch}
              variant="primary"
              disabled={!searchQuery.trim() || isSearching}
              loading={isSearching}
              style={styles.searchButton}
            />
            
            <View style={styles.divider}>
              <View style={styles.dividerLine} />
              <Text style={styles.dividerText}>or</Text>
              <View style={styles.dividerLine} />
            </View>
            
            <TouchableOpacity
              onPress={handleUseCurrentLocation}
              disabled={isGettingLocation}
              style={[styles.locationButton, isGettingLocation && styles.locationButtonDisabled]}
            >
              {isGettingLocation ? (
                <ActivityIndicator size="small" color={colors.primary} />
              ) : (
                <Ionicons name="navigate-outline" size={20} color={colors.primary} />
              )}
              <Text style={styles.locationButtonText}>
                {isGettingLocation ? "Getting location..." : "Use Current Location"}
              </Text>
            </TouchableOpacity>
          </View>

          {/* Search Results */}
          {searchResults && searchResults.length > 0 && (
            <View style={styles.resultsContainer}>
              {searchResults.map((region) => (
                <TouchableOpacity
                  key={region.id}
                  style={styles.resultCard}
                  onPress={() => handleSelectRegion(region)}
                >
                  <Ionicons name="location-sharp" size={20} color={colors.primary} />
                  <Text style={styles.resultText}>{region.name}</Text>
                  <Ionicons name="chevron-forward-outline" size={20} color={colors.textSecondary} />
                </TouchableOpacity>
              ))}
            </View>
          )}

          {searchResults && searchResults.length === 0 && searchQuery.trim() && !isSearching && (
            <Text style={styles.noResults}>No regions found. Try a different search.</Text>
          )}
        </View>
      </View>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
  },
  content: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingTop: spacing.xxl,
  },
  logoContainer: {
    marginBottom: spacing.xxl,
    alignItems: "center",
  },
  title: {
    ...typography.h1,
    textAlign: "center",
    marginBottom: spacing.sm,
    color: colors.textPrimary,
    paddingHorizontal: spacing.xl,
  },
  subtitle: {
    ...typography.bodyLarge,
    textAlign: "center",
    marginBottom: spacing.xxxl,
    color: colors.textSecondary,
    paddingHorizontal: spacing.xl,
    lineHeight: 24,
  },
  searchHero: {
    width: "100%",
    paddingHorizontal: spacing.xl,
  },
  searchContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: colors.surface,
    borderRadius: layout.borderRadius.lg,
    borderWidth: 2,
    borderColor: colors.border,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.base,
    marginBottom: spacing.base,
    shadowColor: colors.shadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  searchIcon: {
    marginRight: spacing.base,
  },
  searchInput: {
    flex: 1,
    ...typography.body,
    color: colors.textPrimary,
    paddingVertical: spacing.sm,
    fontSize: 16,
  },
  clearButton: {
    marginLeft: spacing.sm,
    padding: spacing.xs,
  },
  searchButton: {
    width: "100%",
    marginBottom: spacing.lg,
  },
  divider: {
    flexDirection: "row",
    alignItems: "center",
    marginVertical: spacing.lg,
  },
  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: colors.borderLight,
  },
  dividerText: {
    ...typography.caption,
    color: colors.textSecondary,
    marginHorizontal: spacing.base,
  },
  locationButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    width: "100%",
    paddingVertical: spacing.base,
    paddingHorizontal: spacing.lg,
    backgroundColor: colors.surface,
    borderRadius: layout.borderRadius.md,
    borderWidth: 1,
    borderColor: colors.border,
    gap: spacing.sm,
  },
  locationButtonDisabled: {
    opacity: 0.6,
  },
  locationButtonText: {
    ...typography.body,
    color: colors.primary,
    fontWeight: "600",
  },
  resultsContainer: {
    width: "100%",
    paddingHorizontal: spacing.xl,
    marginTop: spacing.xl,
    gap: spacing.sm,
  },
  resultCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: colors.surface,
    padding: spacing.base,
    borderRadius: layout.borderRadius.md,
    borderWidth: 1,
    borderColor: colors.borderLight,
    gap: spacing.base,
  },
  resultText: {
    ...typography.body,
    flex: 1,
    color: colors.textPrimary,
  },
  noResults: {
    ...typography.body,
    textAlign: "center",
    color: colors.textSecondary,
    marginTop: spacing.lg,
    paddingHorizontal: spacing.xl,
  },
  footerActions: {
    width: "100%",
  },
  loginButton: {
    width: "100%",
  },
});

