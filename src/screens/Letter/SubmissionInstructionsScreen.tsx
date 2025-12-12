import React from "react";
import { View, Text, StyleSheet, ScrollView } from "react-native";
import { ScreenContainer } from "../../components/ui/ScreenContainer";
import { SubmissionOptionCard } from "../../components/letter/SubmissionOptionCard";
import { Button } from "../../components/ui/Button";
import { useLetterDraft } from "../../hooks/useLetterDraft";
import { useTicket } from "../../hooks/useTicket";
import { getTemplateSubmissionRules } from "../../api/templates";
import { Ionicons } from "@expo/vector-icons";
import { colors } from "../../theme/colors";
import { typography } from "../../theme/typography";
import { spacing, layout } from "../../theme/spacing";

interface SubmissionInstructionsScreenProps {
  navigation: any;
  route: { params: { draftId: string } };
}

export function SubmissionInstructionsScreen({
  navigation,
  route,
}: SubmissionInstructionsScreenProps) {
  const { draftId } = route.params;
  const { data: draft } = useLetterDraft(draftId);
  const { data: ticket } = useTicket(draft?.ticketId || null);
  const [submissionRules, setSubmissionRules] = React.useState<any[]>([]);

  React.useEffect(() => {
    const templateId = draft?.templateId;
    if (templateId) {
      getTemplateSubmissionRules(templateId).then(setSubmissionRules).catch(console.error);
    }
  }, [draft?.templateId]);

  const footer = (
    <Button
      title="Continue to Payment"
      onPress={() => navigation.navigate("Paywall", { draftId })}
      variant="primary"
      style={styles.button}
    />
  );

  return (
    <ScreenContainer scrollable footer={footer}>
      <View style={styles.header}>
        <Ionicons name="mail-outline" size={48} color={colors.primary} style={styles.icon} />
        <Text style={styles.title}>Submission Instructions</Text>
        <Text style={styles.description}>
          Follow these steps to submit your dispute letter.
        </Text>
      </View>

      <ScrollView style={styles.rulesContainer} showsVerticalScrollIndicator={false}>
        {submissionRules.map((rule) => (
          <SubmissionOptionCard
            key={rule.id}
            rule={rule}
            ticketIssueDate={ticket?.fields.issueDate || undefined}
          />
        ))}

        {draft?.instructions && (
          <View style={styles.instructionsCard}>
            <View style={styles.instructionsHeader}>
              <Ionicons name="list-outline" size={24} color={colors.primary} />
              <Text style={styles.instructionsTitle}>Next Steps</Text>
            </View>
            {draft.instructions.map((instruction, index) => (
              <View key={index} style={styles.instructionItem}>
                <View style={styles.instructionNumber}>
                  <Text style={styles.instructionNumberText}>{index + 1}</Text>
                </View>
                <Text style={styles.instructionText}>{instruction}</Text>
              </View>
            ))}
          </View>
        )}
      </ScrollView>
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
  rulesContainer: {
    gap: spacing.base,
  },
  instructionsCard: {
    backgroundColor: colors.surface,
    borderRadius: layout.borderRadius.lg,
    padding: layout.cardPadding,
    marginTop: spacing.base,
    borderWidth: 1,
    borderColor: colors.borderLight,
  },
  instructionsHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.sm,
    marginBottom: spacing.lg,
  },
  instructionsTitle: {
    ...typography.h4,
    color: colors.textPrimary,
  },
  instructionItem: {
    flexDirection: "row",
    alignItems: "flex-start",
    marginBottom: spacing.base,
    gap: spacing.base,
  },
  instructionNumber: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: colors.primary,
    alignItems: "center",
    justifyContent: "center",
    flexShrink: 0,
  },
  instructionNumberText: {
    ...typography.caption,
    fontWeight: "700",
    color: colors.textInverse,
  },
  instructionText: {
    ...typography.body,
    flex: 1,
    color: colors.textSecondary,
    lineHeight: 24,
  },
  button: {
    width: "100%",
  },
});

