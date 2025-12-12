import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { QuestionStep } from "../../types/models";
import { QuestionFieldRenderer } from "./QuestionFieldRenderer";
import { colors } from "../../theme/colors";
import { typography } from "../../theme/typography";
import { spacing } from "../../theme/spacing";

interface QuestionStepRendererProps {
  step: QuestionStep;
  answers: Record<string, any>;
  onAnswerChange: (fieldId: string, value: any) => void;
}

export function QuestionStepRenderer({
  step,
  answers,
  onAnswerChange,
}: QuestionStepRendererProps) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>{step.title}</Text>
      {step.description && (
        <Text style={styles.description}>{step.description}</Text>
      )}
      {step.fields.map((field) => (
        <QuestionFieldRenderer
          key={field.id}
          field={field}
          value={answers[field.id]}
          onChange={(value) => onAnswerChange(field.id, value)}
        />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: spacing.xxl,
  },
  title: {
    ...typography.h3,
    marginBottom: spacing.sm,
    color: colors.textPrimary,
  },
  description: {
    ...typography.body,
    color: colors.textSecondary,
    marginBottom: spacing.lg,
    lineHeight: 24,
  },
});

