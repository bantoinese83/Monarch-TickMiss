import React from "react";
import { View, Text, StyleSheet, ScrollView } from "react-native";
import { colors } from "../../theme/colors";
import { typography } from "../../theme/typography";
import { spacing, layout } from "../../theme/spacing";

interface LetterPreviewProps {
  letter: string;
  regionName?: string;
}

export function LetterPreview({ letter, regionName }: LetterPreviewProps) {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>
          Your dispute letter{regionName ? ` for ${regionName}` : ""}
        </Text>
        <Text style={styles.headerSubtitle}>
          Formatted according to local requirements
        </Text>
      </View>
      <ScrollView style={styles.scrollView}>
        <View style={styles.letterContainer}>
          <Text style={styles.letterText}>{letter}</Text>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    padding: layout.cardPadding,
    borderBottomWidth: 1,
    borderBottomColor: colors.borderLight,
    backgroundColor: colors.surface,
  },
  headerTitle: {
    ...typography.h4,
    marginBottom: spacing.xs,
    color: colors.textPrimary,
  },
  headerSubtitle: {
    ...typography.bodySmall,
    color: colors.textSecondary,
  },
  scrollView: {
    flex: 1,
  },
  letterContainer: {
    padding: layout.cardPadding,
    backgroundColor: colors.background,
  },
  letterText: {
    ...typography.body,
    lineHeight: 26,
    color: colors.textPrimary,
    fontFamily: "System",
  },
});

