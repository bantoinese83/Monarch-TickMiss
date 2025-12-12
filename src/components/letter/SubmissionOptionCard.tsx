import React from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { SubmissionRule } from "../../types/models";
import { formatDate } from "../../utils/formatters";
import { Ionicons } from "@expo/vector-icons";
import { colors } from "../../theme/colors";
import { typography } from "../../theme/typography";
import { spacing, layout } from "../../theme/spacing";

interface SubmissionOptionCardProps {
  rule: SubmissionRule;
  ticketIssueDate?: string;
}

export function SubmissionOptionCard({
  rule,
  ticketIssueDate,
}: SubmissionOptionCardProps) {
  const deadline = ticketIssueDate && rule.deadlineRule
    ? new Date(ticketIssueDate)
    : null;
  if (deadline && rule.deadlineRule) {
    deadline.setDate(deadline.getDate() + rule.deadlineRule.daysFromIssue);
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Ionicons name="mail-outline" size={24} color={colors.primary} />
        <Text style={styles.title}>{rule.name}</Text>
      </View>
      
      {rule.addressText && (
        <View style={styles.infoRow}>
          <Ionicons name="location-outline" size={18} color={colors.textSecondary} />
          <Text style={styles.address}>{rule.addressText}</Text>
        </View>
      )}
      
      {rule.portalUrl && (
        <TouchableOpacity style={styles.linkContainer} onPress={() => {}}>
          <Ionicons name="globe-outline" size={18} color={colors.primary} />
          <Text style={styles.link}>{rule.portalUrl}</Text>
        </TouchableOpacity>
      )}
      
      {deadline && (
        <View style={styles.deadlineContainer}>
          <Ionicons name="time-outline" size={18} color={colors.warning} />
          <Text style={styles.deadline}>
            Deadline: {formatDate(deadline.toISOString())}
          </Text>
        </View>
      )}
      
      {rule.requires.length > 0 && (
        <View style={styles.requiresContainer}>
          <View style={styles.requiresHeader}>
            <Ionicons name="checkmark-circle-outline" size={18} color={colors.textPrimary} />
            <Text style={styles.requiresTitle}>Required:</Text>
          </View>
          {rule.requires.map((req, index) => (
            <View key={index} style={styles.requiresItem}>
              <Ionicons name="ellipse" size={8} color={colors.textSecondary} />
              <Text style={styles.requiresText}>{req.replace(/_/g, " ")}</Text>
            </View>
          ))}
        </View>
      )}
      
      {rule.notes && (
        <View style={styles.notesContainer}>
          <Ionicons name="information-circle-outline" size={18} color={colors.info} />
          <Text style={styles.notes}>{rule.notes}</Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.surface,
    borderRadius: layout.borderRadius.lg,
    padding: layout.cardPadding,
    marginBottom: spacing.base,
    borderWidth: 1,
    borderColor: colors.borderLight,
    gap: spacing.base,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.sm,
    marginBottom: spacing.sm,
    paddingBottom: spacing.base,
    borderBottomWidth: 1,
    borderBottomColor: colors.borderLight,
  },
  title: {
    ...typography.h4,
    flex: 1,
    color: colors.textPrimary,
  },
  infoRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: spacing.sm,
  },
  address: {
    ...typography.bodySmall,
    flex: 1,
    color: colors.textSecondary,
    lineHeight: 20,
  },
  linkContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.sm,
  },
  link: {
    ...typography.bodySmall,
    color: colors.primary,
    textDecorationLine: "underline",
  },
  deadlineContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.sm,
    backgroundColor: colors.warningLight,
    padding: spacing.base,
    borderRadius: layout.borderRadius.md,
    borderWidth: 1,
    borderColor: colors.warning + "30",
  },
  deadline: {
    ...typography.bodySmall,
    fontWeight: "600",
    flex: 1,
    color: colors.warning,
  },
  requiresContainer: {
    marginTop: spacing.sm,
    gap: spacing.sm,
  },
  requiresHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.sm,
  },
  requiresTitle: {
    ...typography.label,
    color: colors.textPrimary,
  },
  requiresItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.sm,
    marginLeft: spacing.xxl,
  },
  requiresText: {
    ...typography.bodySmall,
    flex: 1,
    color: colors.textSecondary,
  },
  notesContainer: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: spacing.sm,
    backgroundColor: colors.infoLight,
    padding: spacing.base,
    borderRadius: layout.borderRadius.md,
    borderWidth: 1,
    borderColor: colors.info + "30",
  },
  notes: {
    ...typography.bodySmall,
    flex: 1,
    color: colors.textSecondary,
    fontStyle: "italic",
  },
});

