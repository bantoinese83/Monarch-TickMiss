import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { colors } from "../../theme/colors";

interface LogoProps {
  size?: "small" | "medium" | "large";
  showText?: boolean;
  variant?: "default" | "light";
}

export function Logo({ 
  size = "medium", 
  showText = true,
  variant = "default" 
}: LogoProps) {
  const sizeMap = {
    small: { icon: 24, text: 18, spacing: 8 },
    medium: { icon: 32, text: 24, spacing: 10 },
    large: { icon: 48, text: 32, spacing: 12 },
  };

  const { icon, text, spacing } = sizeMap[size];
  const textColor = variant === "light" ? colors.textInverse : colors.primary;

  return (
    <View style={styles.container}>
      <View style={[styles.iconContainer, { width: icon, height: icon }]}>
        <Ionicons 
          name="document-text" 
          size={icon * 0.7} 
          color={colors.primary} 
        />
        <View style={[styles.badge, { width: icon * 0.4, height: icon * 0.4 }]}>
          <Ionicons 
            name="close-circle" 
            size={icon * 0.25} 
            color={colors.error} 
          />
        </View>
      </View>
      {showText && (
        <View style={[styles.textContainer, { marginLeft: spacing }]}>
          <Text style={[styles.text, { fontSize: text, color: textColor }]}>
            TickMiss
          </Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    flexWrap: "nowrap",
  },
  iconContainer: {
    position: "relative",
    backgroundColor: colors.primaryLight + "20",
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
    flexShrink: 0,
  },
  badge: {
    position: "absolute",
    top: -2,
    right: -2,
    backgroundColor: colors.background,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
  },
  textContainer: {
    flexShrink: 1,
    minWidth: 0,
  },
  text: {
    fontWeight: "700",
    letterSpacing: 0.5,
  },
  textAccent: {
    color: colors.secondary,
  },
});

