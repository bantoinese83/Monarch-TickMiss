import React from "react";
import { View, Text, StyleSheet, ActivityIndicator } from "react-native";
import { ScreenContainer } from "../../components/ui/ScreenContainer";
import { LetterPreview } from "../../components/letter/LetterPreview";
import { Button } from "../../components/ui/Button";
import { useLetterDraft } from "../../hooks/useLetterDraft";
import { Ionicons } from "@expo/vector-icons";
import { colors } from "../../theme/colors";
import { typography } from "../../theme/typography";
import { spacing, layout } from "../../theme/spacing";

interface LetterPreviewScreenProps {
  navigation: any;
  route: { params: { draftId: string } };
}

export function LetterPreviewScreen({ navigation, route }: LetterPreviewScreenProps) {
  const { draftId } = route.params;
  const { data: draft, isLoading } = useLetterDraft(draftId);

  const footer = (
    <View style={styles.footer}>
      <View style={styles.disclaimerCard}>
        <Ionicons name="information-circle-outline" size={20} color={colors.info} />
        <Text style={styles.disclaimer}>
          We can't guarantee outcomes; this letter follows common dispute practices for your region.
        </Text>
      </View>
      <Button
        title="Next: Submission Instructions"
        onPress={() => navigation.navigate("SubmissionInstructions", { draftId })}
        variant="primary"
        style={styles.button}
      />
    </View>
  );

  if (isLoading || !draft) {
    return (
      <ScreenContainer>
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color={colors.primary} />
          <Text style={styles.loadingText}>Loading letter...</Text>
        </View>
      </ScreenContainer>
    );
  }

  return (
    <ScreenContainer footer={footer}>
      <View style={styles.header}>
        <Ionicons name="document-text" size={48} color={colors.primary} style={styles.icon} />
        <Text style={styles.title}>Your Dispute Letter</Text>
        <Text style={styles.subtitle}>
          Review your personalized letter below
        </Text>
      </View>
      <LetterPreview letter={draft.generatedText} />
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  header: {
    alignItems: "center",
    marginBottom: spacing.xxl,
  },
  icon: {
    marginBottom: spacing.base,
  },
  title: {
    ...typography.h3,
    textAlign: "center",
    marginBottom: spacing.sm,
    color: colors.textPrimary,
  },
  subtitle: {
    ...typography.body,
    textAlign: "center",
    color: colors.textSecondary,
  },
  loadingContainer: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    gap: spacing.base,
  },
  loadingText: {
    ...typography.body,
    color: colors.textSecondary,
  },
  footer: {
    gap: spacing.base,
  },
  disclaimerCard: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: spacing.sm,
    backgroundColor: colors.infoLight,
    padding: spacing.base,
    borderRadius: layout.borderRadius.md,
    borderWidth: 1,
    borderColor: colors.info + "30",
  },
  disclaimer: {
    ...typography.caption,
    flex: 1,
    color: colors.textSecondary,
  },
  button: {
    width: "100%",
  },
});

