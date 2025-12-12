import React from "react";
import { View, Text, StyleSheet, ScrollView } from "react-native";
import { ScreenContainer } from "../../components/ui/ScreenContainer";
import { Button } from "../../components/ui/Button";
import { useCreateLetterDraft, useGenerateLetter, useUpdateLetterAnswers } from "../../hooks/useLetterDraft";
import { Ionicons } from "@expo/vector-icons";
import { colors } from "../../theme/colors";
import { typography } from "../../theme/typography";
import { spacing, layout } from "../../theme/spacing";

interface ReviewAnswersScreenProps {
  navigation: any;
  route: { params: { ticketId: string; templateId: string; answers: any } };
}

export function ReviewAnswersScreen({ navigation, route }: ReviewAnswersScreenProps) {
  const { ticketId, templateId, answers } = route.params;
  const createDraftMutation = useCreateLetterDraft();
  const updateAnswersMutation = useUpdateLetterAnswers();
  const generateLetterMutation = useGenerateLetter();

  const handleGenerate = async () => {
    try {
      // Create draft
      const draft = await createDraftMutation.mutateAsync({
        ticketId,
        templateId,
      });

      // Update with answers
      await updateAnswersMutation.mutateAsync({
        draftId: draft.id,
        answers,
      });

      // Generate letter
      const generatedDraft = await generateLetterMutation.mutateAsync(draft.id);

      navigation.navigate("LetterPreview", { draftId: generatedDraft.id });
    } catch (error) {
      console.error("Failed to generate letter:", error);
      alert("Failed to generate letter. Please try again.");
    }
  };

  const footer = (
    <Button
      title="Generate Letter"
      onPress={handleGenerate}
      variant="primary"
      loading={createDraftMutation.isPending || updateAnswersMutation.isPending || generateLetterMutation.isPending}
      style={styles.button}
    />
  );

  return (
    <ScreenContainer scrollable footer={footer}>
      <View style={styles.header}>
        <Ionicons name="document-text-outline" size={48} color={colors.primary} style={styles.icon} />
        <Text style={styles.title}>Review Your Answers</Text>
        <Text style={styles.description}>
          Please review your responses before we generate your dispute letter.
        </Text>
      </View>

      <View style={styles.summaryCard}>
        <ScrollView style={styles.summaryContainer} showsVerticalScrollIndicator={false}>
          {Object.entries(answers).map(([key, value]) => (
            <View key={key} style={styles.summaryItem}>
              <View style={styles.summaryItemHeader}>
                <Ionicons name="checkmark-circle" size={20} color={colors.success} />
                <Text style={styles.summaryLabel}>
                  {key.replace(/([A-Z])/g, " $1").replace(/^./, (str) => str.toUpperCase())}
                </Text>
              </View>
              <Text style={styles.summaryValue}>
                {typeof value === "object" ? JSON.stringify(value, null, 2) : String(value)}
              </Text>
            </View>
          ))}
        </ScrollView>
      </View>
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
  description: {
    ...typography.body,
    textAlign: "center",
    color: colors.textSecondary,
    paddingHorizontal: spacing.xl,
  },
  summaryCard: {
    backgroundColor: colors.surface,
    borderRadius: layout.borderRadius.lg,
    padding: layout.cardPadding,
    borderWidth: 1,
    borderColor: colors.borderLight,
    maxHeight: 500,
  },
  summaryContainer: {
    flex: 1,
  },
  summaryItem: {
    padding: spacing.base,
    backgroundColor: colors.background,
    borderRadius: layout.borderRadius.md,
    marginBottom: spacing.base,
    borderWidth: 1,
    borderColor: colors.borderLight,
  },
  summaryItemHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.sm,
    marginBottom: spacing.sm,
  },
  summaryLabel: {
    ...typography.label,
    color: colors.textPrimary,
  },
  summaryValue: {
    ...typography.body,
    color: colors.textSecondary,
    marginLeft: spacing.xxl,
  },
  button: {
    width: "100%",
  },
});

