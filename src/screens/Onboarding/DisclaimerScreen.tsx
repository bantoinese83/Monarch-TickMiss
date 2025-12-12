import React, { useState } from "react";
import { View, Text, StyleSheet, ScrollView } from "react-native";
import { ScreenContainer } from "../../components/ui/ScreenContainer";
import { Button } from "../../components/ui/Button";
import { Checkbox } from "../../components/ui/Checkbox";
import { Ionicons } from "@expo/vector-icons";
import { colors } from "../../theme/colors";
import { typography } from "../../theme/typography";
import { spacing, layout } from "../../theme/spacing";

interface DisclaimerScreenProps {
  navigation: any;
}

export function DisclaimerScreen({ navigation }: DisclaimerScreenProps) {
  const [agreed, setAgreed] = useState(false);

  const footer = (
    <Button
      title="Continue"
      onPress={() => navigation.navigate("TicketType")}
      variant="primary"
      disabled={!agreed}
      style={styles.button}
    />
  );

  return (
    <ScreenContainer scrollable footer={footer}>
      <View style={styles.header}>
        <View style={styles.iconContainer}>
          <Ionicons name="shield-checkmark-outline" size={48} color={colors.primary} />
        </View>
        <Text style={styles.title}>Important Disclaimer</Text>
        <Text style={styles.subtitle}>
          Please read and acknowledge before proceeding
        </Text>
      </View>

      <View style={styles.content}>
        <View style={styles.disclaimerCard}>
          <View style={styles.disclaimerItem}>
            <Ionicons name="information-circle" size={24} color={colors.info} />
            <Text style={styles.text}>
              This app helps you format documents and understand the dispute process.
              It is <Text style={styles.bold}>not legal advice</Text>.
            </Text>
          </View>
          
          <View style={styles.disclaimerItem}>
            <Ionicons name="briefcase-outline" size={24} color={colors.warning} />
            <Text style={styles.text}>
              For serious offenses, please consult a qualified attorney.
            </Text>
          </View>
          
          <View style={styles.disclaimerItem}>
            <Ionicons name="alert-circle-outline" size={24} color={colors.textSecondary} />
            <Text style={styles.text}>
              We cannot guarantee outcomes. This tool is designed to help you
              communicate your case clearly and professionally.
            </Text>
          </View>
        </View>

        <Checkbox
          label="I understand and agree to these terms"
          checked={agreed}
          onToggle={setAgreed}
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
  iconContainer: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: colors.primaryLight + "15",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: spacing.lg,
  },
  title: {
    ...typography.h2,
    textAlign: "center",
    marginBottom: spacing.sm,
    color: colors.textPrimary,
  },
  subtitle: {
    ...typography.body,
    textAlign: "center",
    color: colors.textSecondary,
  },
  content: {
    gap: spacing.lg,
  },
  disclaimerCard: {
    backgroundColor: colors.surface,
    borderRadius: layout.borderRadius.lg,
    padding: layout.cardPadding,
    borderWidth: 1,
    borderColor: colors.borderLight,
    gap: spacing.lg,
  },
  disclaimerItem: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: spacing.base,
  },
  text: {
    ...typography.body,
    flex: 1,
    color: colors.textSecondary,
    lineHeight: 24,
  },
  bold: {
    fontWeight: "700",
    color: colors.textPrimary,
  },
  button: {
    width: "100%",
  },
});

