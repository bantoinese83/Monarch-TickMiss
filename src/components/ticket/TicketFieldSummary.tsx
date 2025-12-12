import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { TicketFields } from "../../types/models";
import { formatCurrency, formatDate } from "../../utils/formatters";
import { Ionicons } from "@expo/vector-icons";
import { colors } from "../../theme/colors";
import { typography } from "../../theme/typography";
import { spacing, layout } from "../../theme/spacing";

interface TicketFieldSummaryProps {
  fields: TicketFields;
}

export function TicketFieldSummary({ fields }: TicketFieldSummaryProps) {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Ionicons name="receipt-outline" size={20} color={colors.primary} />
        <Text style={styles.title}>Ticket Details</Text>
      </View>
      {fields.citationNumber && (
        <FieldRow icon="barcode-outline" label="Citation #" value={fields.citationNumber} />
      )}
      {fields.violationDate && (
        <FieldRow icon="calendar-outline" label="Date" value={formatDate(fields.violationDate)} />
      )}
      {fields.locationText && (
        <FieldRow icon="location-outline" label="Location" value={fields.locationText} />
      )}
      {fields.violationCode && (
        <FieldRow icon="code-outline" label="Code" value={fields.violationCode} />
      )}
      {fields.violationDescription && (
        <FieldRow icon="document-text-outline" label="Violation" value={fields.violationDescription} />
      )}
      {fields.fineAmount && (
        <FieldRow
          icon="cash-outline"
          label="Fine"
          value={formatCurrency(fields.fineAmount, fields.currency)}
        />
      )}
      {fields.dueDate && (
        <FieldRow icon="time-outline" label="Due Date" value={formatDate(fields.dueDate)} />
      )}
    </View>
  );
}

function FieldRow({ icon, label, value }: { icon?: string; label: string; value: string }) {
  return (
    <View style={styles.row}>
      <View style={styles.labelContainer}>
        {icon && <Ionicons name={icon as any} size={16} color={colors.textSecondary} style={styles.icon} />}
        <Text style={styles.label}>{label}</Text>
      </View>
      <Text style={styles.value}>{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.surface,
    borderRadius: layout.borderRadius.lg,
    padding: layout.cardPadding,
    borderWidth: 1,
    borderColor: colors.borderLight,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.sm,
    marginBottom: spacing.lg,
    paddingBottom: spacing.base,
    borderBottomWidth: 1,
    borderBottomColor: colors.borderLight,
  },
  title: {
    ...typography.h4,
    color: colors.textPrimary,
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: spacing.base,
    paddingVertical: spacing.sm,
  },
  labelContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.sm,
    flex: 1,
  },
  icon: {
    marginRight: 0,
  },
  label: {
    ...typography.bodySmall,
    color: colors.textSecondary,
    fontWeight: "500",
  },
  value: {
    ...typography.body,
    color: colors.textPrimary,
    fontWeight: "600",
    textAlign: "right",
    flexShrink: 1,
    marginLeft: spacing.base,
  },
});

