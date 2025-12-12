import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { ScreenContainer } from "../../components/ui/ScreenContainer";
import { Button } from "../../components/ui/Button";
import { useExportLetterPDF, useEmailLetter } from "../../hooks/useLetterDraft";
import { useState } from "react";
import { Ionicons } from "@expo/vector-icons";
import { colors } from "../../theme/colors";
import { typography } from "../../theme/typography";
import { spacing, layout } from "../../theme/spacing";

interface SuccessScreenProps {
  navigation: any;
  route: { params: { draftId: string; paymentId: string } };
}

export function SuccessScreen({ navigation, route }: SuccessScreenProps) {
  const { draftId } = route.params;
  const exportPDFMutation = useExportLetterPDF();
  const emailLetterMutation = useEmailLetter();
  const [email, setEmail] = useState("");

  const handleDownload = async () => {
    try {
      const result = await exportPDFMutation.mutateAsync(draftId);
      // In a real app, you would open the PDF URL or download it
      alert("Letter downloaded! Check your downloads folder.");
    } catch (error) {
      console.error("Export failed:", error);
      alert("Failed to download. Please try again.");
    }
  };

  const handleEmail = async () => {
    if (!email.trim()) {
      alert("Please enter your email");
      return;
    }

    try {
      await emailLetterMutation.mutateAsync({ draftId, email });
      alert("Letter sent to your email!");
    } catch (error) {
      console.error("Email failed:", error);
      alert("Failed to send email. Please try again.");
    }
  };

  return (
    <ScreenContainer scrollable>
      <View style={styles.container}>
        <View style={styles.successIcon}>
          <Ionicons name="checkmark-circle" size={80} color={colors.success} />
        </View>
        <Text style={styles.title}>Payment Successful!</Text>
        <Text style={styles.description}>
          Your dispute letter is ready. Download it or have it sent to your email.
        </Text>

        <View style={styles.checklist}>
          <Text style={styles.checklistTitle}>Before you send:</Text>
          <ChecklistItem text="Print the letter" />
          <ChecklistItem text="Sign the letter" />
          <ChecklistItem text="Attach a copy of your ticket" />
          <ChecklistItem text="Mail by the deadline" />
        </View>

        <View style={styles.buttonContainer}>
          <Button
            title="Download PDF"
            onPress={handleDownload}
            variant="primary"
            loading={exportPDFMutation.isPending}
            style={styles.button}
          />
        </View>

        <View style={styles.emailSection}>
          <Text style={styles.emailLabel}>Or send to email:</Text>
          <View style={styles.buttonContainer}>
            <Button
              title="Email Me"
              onPress={handleEmail}
              variant="outline"
              loading={emailLetterMutation.isPending}
              style={styles.button}
            />
          </View>
        </View>
      </View>
    </ScreenContainer>
  );
}

function ChecklistItem({ text }: { text: string }) {
  return (
    <View style={styles.checklistItem}>
      <Ionicons name="checkmark-circle" size={20} color={colors.success} />
      <Text style={styles.checklistText}>{text}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
  },
  successIcon: {
    marginBottom: 24,
  },
  title: {
    ...typography.h2,
    marginBottom: 12,
    color: colors.textPrimary,
    textAlign: "center",
  },
  description: {
    ...typography.body,
    color: colors.textSecondary,
    textAlign: "center",
    marginBottom: spacing.xxl,
    paddingHorizontal: spacing.base,
  },
  checklist: {
    width: "100%",
    backgroundColor: colors.successLight,
    borderRadius: layout.borderRadius.lg,
    padding: layout.cardPadding,
    marginBottom: spacing.xxl,
    borderWidth: 1,
    borderColor: colors.success + "30",
  },
  checklistTitle: {
    ...typography.h4,
    marginBottom: 16,
    color: colors.textPrimary,
  },
  checklistItem: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 12,
    gap: 12,
  },
  checklistText: {
    ...typography.body,
    flex: 1,
    color: colors.textPrimary,
  },
  buttonContainer: {
    width: "100%",
    marginBottom: 16,
  },
  button: {
    width: "100%",
  },
  emailSection: {
    width: "100%",
    marginTop: 16,
  },
  emailLabel: {
    fontSize: 14,
    color: "#666",
    marginBottom: 8,
    textAlign: "center",
  },
});

