import React, { useState, useEffect } from "react";
import { View, Text, StyleSheet, ActivityIndicator } from "react-native";
import { ScreenContainer } from "../../components/ui/ScreenContainer";
import { QuestionStepRenderer } from "../../components/questionnaire/QuestionStepRenderer";
import { Button } from "../../components/ui/Button";
import { StepIndicator } from "../../components/ui/StepIndicator";
import { useQuestionnaire } from "../../hooks/useQuestionnaire";
import { saveQuestionnaireAnswers } from "../../hooks/useQuestionnaire";
import { QuestionnaireAnswers } from "../../types/models";
import { colors } from "../../theme/colors";
import { typography } from "../../theme/typography";
import { spacing } from "../../theme/spacing";

interface QuestionnaireScreenProps {
  navigation: any;
  route: { params: { ticketId: string; templateId: string } };
}

export function QuestionnaireScreen({ navigation, route }: QuestionnaireScreenProps) {
  const { ticketId, templateId } = route.params;
  const { data: questionnaire, isLoading } = useQuestionnaire(templateId);
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, any>>({});

  const currentStep = questionnaire?.steps[currentStepIndex];

  const handleAnswerChange = (fieldId: string, value: any) => {
    setAnswers((prev) => ({ ...prev, [fieldId]: value }));
  };

  const handleNext = async () => {
    if (currentStepIndex < (questionnaire?.steps.length || 0) - 1) {
      setCurrentStepIndex(currentStepIndex + 1);
    } else {
      // Save answers and navigate to review
      await saveQuestionnaireAnswers(ticketId, answers);
      navigation.navigate("ReviewAnswers", { ticketId, templateId, answers });
    }
  };

  const handleBack = () => {
    if (currentStepIndex > 0) {
      setCurrentStepIndex(currentStepIndex - 1);
    } else {
      navigation.goBack();
    }
  };

  const isStepValid = () => {
    if (!currentStep) return false;
    return currentStep.fields.every(
      (field) => !field.required || answers[field.id] !== undefined
    );
  };

  if (isLoading) {
    return (
      <ScreenContainer>
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color={colors.primary} />
          <Text style={styles.loadingText}>Loading questionnaire...</Text>
        </View>
      </ScreenContainer>
    );
  }

  if (!questionnaire) {
    return (
      <ScreenContainer>
        <View style={styles.errorContainer}>
          <Text style={styles.errorText}>Questionnaire not found</Text>
          <Text style={styles.errorSubtext}>
            Template ID: {templateId}
          </Text>
          <Button
            title="Go Back"
            onPress={() => navigation.goBack()}
            variant="primary"
            style={styles.button}
          />
        </View>
      </ScreenContainer>
    );
  }

  const footer = (
    <View style={styles.actions}>
      <Button
        title="Back"
        onPress={handleBack}
        variant="outline"
        style={styles.backButton}
      />
      <Button
        title={currentStepIndex === questionnaire.steps.length - 1 ? "Review" : "Next"}
        onPress={handleNext}
        variant="primary"
        disabled={!isStepValid()}
        style={styles.nextButton}
      />
    </View>
  );

  return (
    <ScreenContainer scrollable footer={footer}>
      <StepIndicator
        currentStep={currentStepIndex + 1}
        totalSteps={questionnaire.steps.length}
      />

      {currentStep && (
        <QuestionStepRenderer
          step={currentStep}
          answers={answers}
          onAnswerChange={handleAnswerChange}
        />
      )}
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  actions: {
    flexDirection: "row",
    gap: spacing.base,
  },
  backButton: {
    flex: 1,
  },
  nextButton: {
    flex: 1,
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
  errorContainer: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: spacing.xl,
  },
  errorText: {
    ...typography.h4,
    color: colors.error,
    textAlign: "center",
    marginBottom: spacing.sm,
  },
  errorSubtext: {
    ...typography.bodySmall,
    color: colors.textSecondary,
    textAlign: "center",
    marginBottom: spacing.xxl,
  },
  button: {
    width: "100%",
  },
});

