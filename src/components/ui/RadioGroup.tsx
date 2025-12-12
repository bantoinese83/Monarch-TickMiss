import React from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { colors } from "../../theme/colors";
import { typography } from "../../theme/typography";

interface RadioOption {
  id: string;
  label: string;
  description?: string;
}

interface RadioGroupProps {
  options: RadioOption[];
  selectedId: string | null;
  onSelect: (id: string) => void;
  label?: string;
}

export function RadioGroup({
  options,
  selectedId,
  onSelect,
  label,
}: RadioGroupProps) {
  return (
    <View style={styles.container}>
      {label && <Text style={styles.label}>{label}</Text>}
      {options.map((option) => (
        <TouchableOpacity
          key={option.id}
          style={styles.option}
          onPress={() => onSelect(option.id)}
          activeOpacity={0.7}
        >
          <View style={styles.radioContainer}>
            <View
              style={[
                styles.radio,
                selectedId === option.id && styles.radioSelected,
              ]}
            >
              {selectedId === option.id && <View style={styles.radioInner} />}
            </View>
            <View style={styles.optionContent}>
              <Text style={styles.optionLabel}>{option.label}</Text>
              {option.description && (
                <Text style={styles.optionDescription}>{option.description}</Text>
              )}
            </View>
          </View>
        </TouchableOpacity>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 20,
  },
  label: {
    ...typography.label,
    marginBottom: 16,
    color: colors.textPrimary,
  },
  option: {
    marginBottom: 12,
    padding: 16,
    backgroundColor: colors.surface,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: colors.borderLight,
  },
  radioContainer: {
    flexDirection: "row",
    alignItems: "flex-start",
  },
  radio: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: colors.border,
    marginRight: 12,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: colors.background,
  },
  radioSelected: {
    borderColor: colors.primary,
  },
  radioInner: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: colors.primary,
  },
  optionContent: {
    flex: 1,
  },
  optionLabel: {
    ...typography.body,
    color: colors.textPrimary,
    fontWeight: "500",
  },
  optionDescription: {
    ...typography.bodySmall,
    color: colors.textSecondary,
    marginTop: 4,
  },
});

