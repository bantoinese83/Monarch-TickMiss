import React, { useState } from "react";
import { View, Text, StyleSheet } from "react-native";
import { ScreenContainer } from "../../components/ui/ScreenContainer";
import { TicketFieldSummary } from "../../components/ticket/TicketFieldSummary";
import { TextInput } from "../../components/ui/TextInput";
import { Button } from "../../components/ui/Button";
import { useTicket, useUpdateTicket } from "../../hooks/useTicket";
import { useRegion } from "../../hooks/useRegion";
import { getRegionTemplates } from "../../api/regions";
import { Ionicons } from "@expo/vector-icons";
import { colors } from "../../theme/colors";
import { typography } from "../../theme/typography";
import { spacing, layout } from "../../theme/spacing";

interface TicketReviewScreenProps {
  navigation: any;
  route: { params: { ticketId: string } };
}

export function TicketReviewScreen({ navigation, route }: TicketReviewScreenProps) {
  const { ticketId } = route.params;
  const { data: ticket, isLoading } = useTicket(ticketId);
  const updateTicketMutation = useUpdateTicket();
  const { selectedRegion } = useRegion();

  const [fields, setFields] = useState(ticket?.fields || {});

  React.useEffect(() => {
    if (ticket?.fields) {
      setFields(ticket.fields);
    }
  }, [ticket]);

  const handleFieldChange = (key: string, value: string) => {
    setFields((prev) => ({ ...prev, [key]: value }));
  };

  const handleContinue = async () => {
    if (!ticket || !selectedRegion) return;

    try {
      await updateTicketMutation.mutateAsync({
        ticketId: ticket.id,
        fields,
      });

      // Get template for this region and ticket type
      const templates = await getRegionTemplates(selectedRegion.id, ticket.type);
      
      if (!templates || templates.length === 0) {
        alert("No template found for this region and ticket type. Please contact support.");
        return;
      }

      // Use the first matching template
      const template = templates[0];
      
      navigation.navigate("Questionnaire", {
        ticketId: ticket.id,
        templateId: template.id,
      });
    } catch (error: any) {
      console.error("Failed to update ticket or get template:", error);
      alert(error.message || "Failed to proceed. Please try again.");
    }
  };

  if (isLoading) {
    return (
      <ScreenContainer>
        <Text>Loading...</Text>
      </ScreenContainer>
    );
  }

  const footer = (
    <Button
      title="Continue"
      onPress={handleContinue}
      variant="primary"
      loading={updateTicketMutation.isPending}
      style={styles.button}
    />
  );

  return (
    <ScreenContainer scrollable footer={footer}>
      <View style={styles.header}>
        <Ionicons name="checkmark-circle-outline" size={48} color={colors.primary} style={styles.icon} />
        <Text style={styles.title}>Review Ticket Details</Text>
        <Text style={styles.description}>
          Please verify and correct any information extracted from your ticket.
        </Text>
      </View>

      <View style={styles.summaryCard}>
        <TicketFieldSummary fields={fields} />
      </View>

      <View style={styles.editSection}>
        <View style={styles.sectionHeader}>
          <Ionicons name="create-outline" size={20} color={colors.textPrimary} />
          <Text style={styles.sectionTitle}>Edit Details</Text>
        </View>

      <TextInput
        label="Citation Number"
        value={fields.citationNumber || ""}
        onChangeText={(value) => handleFieldChange("citationNumber", value)}
        placeholder="Enter citation number"
      />

      <TextInput
        label="Violation Date"
        value={fields.violationDate || ""}
        onChangeText={(value) => handleFieldChange("violationDate", value)}
        placeholder="YYYY-MM-DD"
      />

      <TextInput
        label="Location"
        value={fields.locationText || ""}
        onChangeText={(value) => handleFieldChange("locationText", value)}
        placeholder="Enter location"
      />

      <TextInput
        label="Violation Code"
        value={fields.violationCode || ""}
        onChangeText={(value) => handleFieldChange("violationCode", value)}
        placeholder="Enter violation code"
      />

        <TextInput
          label="Fine Amount"
          value={fields.fineAmount?.toString() || ""}
          onChangeText={(value) =>
            handleFieldChange("fineAmount", value)
          }
          placeholder="0.00"
          keyboardType="numeric"
        />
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
    marginBottom: spacing.xxl,
    borderWidth: 1,
    borderColor: colors.borderLight,
  },
  editSection: {
    gap: spacing.base,
  },
  sectionHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.sm,
    marginBottom: spacing.base,
  },
  sectionTitle: {
    ...typography.h4,
    color: colors.textPrimary,
  },
  button: {
    width: "100%",
  },
});

