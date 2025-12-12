import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { ScreenContainer } from "../../components/ui/ScreenContainer";
import { Button } from "../../components/ui/Button";
import { formatCurrency } from "../../utils/formatters";
import { Ionicons } from "@expo/vector-icons";
import { colors } from "../../theme/colors";
import { typography } from "../../theme/typography";

interface PaywallScreenProps {
  navigation: any;
  route: { params: { draftId: string } };
}

const PLANS = [
  {
    id: "one_time",
    name: "One-Time",
    price: 9.99,
    description: "Get this letter + instructions",
  },
  {
    id: "subscription",
    name: "Monthly",
    price: 19.99,
    description: "Unlimited letters & updates",
  },
];

export function PaywallScreen({ navigation, route }: PaywallScreenProps) {
  const { draftId } = route.params;
  const [selectedPlan, setSelectedPlan] = React.useState<string | null>(null);

  const handleContinue = () => {
    if (selectedPlan) {
      navigation.navigate("Checkout", { draftId, planType: selectedPlan });
    }
  };

  return (
    <ScreenContainer scrollable>
      <View style={styles.header}>
        <Text style={styles.title}>Get Your Letter</Text>
        <Text style={styles.subtitle}>
          Professional letter tailored to your region
        </Text>
      </View>

      <View style={styles.features}>
        <FeatureItem text="Professional letter tailored to your region" />
        <FeatureItem text="Step-by-step submission instructions" />
        <FeatureItem text="Reusable for 30 days" />
      </View>

      <View style={styles.plans}>
        {PLANS.map((plan) => (
          <View
            key={plan.id}
            style={[
              styles.planCard,
              selectedPlan === plan.id && styles.planCardSelected,
            ]}
          >
            <Button
              title=""
              onPress={() => setSelectedPlan(plan.id)}
              variant={selectedPlan === plan.id ? "primary" : "outline"}
              style={styles.planButton}
            />
            <View style={styles.planContent}>
              <Text style={styles.planName}>{plan.name}</Text>
              <Text style={styles.planPrice}>
                {formatCurrency(plan.price, "USD")}
              </Text>
              <Text style={styles.planDescription}>{plan.description}</Text>
            </View>
          </View>
        ))}
      </View>

      <View style={styles.buttonContainer}>
        <Button
          title="Continue to Checkout"
          onPress={handleContinue}
          variant="primary"
          disabled={!selectedPlan}
          style={styles.button}
        />
      </View>
    </ScreenContainer>
  );
}

function FeatureItem({ text }: { text: string }) {
  return (
    <View style={styles.featureItem}>
      <View style={styles.featureIconContainer}>
        <Ionicons name="checkmark-circle" size={24} color={colors.success} />
      </View>
      <Text style={styles.featureText}>{text}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    marginBottom: 32,
    alignItems: "center",
  },
  title: {
    ...typography.h2,
    marginBottom: 8,
    color: colors.textPrimary,
    textAlign: "center",
  },
  subtitle: {
    ...typography.body,
    color: colors.textSecondary,
    textAlign: "center",
  },
  features: {
    marginBottom: 32,
    backgroundColor: colors.surface,
    padding: 20,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: colors.borderLight,
  },
  featureItem: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 16,
  },
  featureIconContainer: {
    marginRight: 12,
  },
  featureText: {
    ...typography.body,
    flex: 1,
    color: colors.textPrimary,
  },
  plans: {
    marginBottom: 32,
  },
  planCard: {
    flexDirection: "row",
    borderWidth: 2,
    borderColor: colors.border,
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
    alignItems: "center",
    backgroundColor: colors.background,
    shadowColor: colors.shadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  planCardSelected: {
    borderColor: colors.primary,
    backgroundColor: colors.primaryLight + "10",
    shadowOpacity: 0.2,
  },
  planButton: {
    width: 24,
    height: 24,
    marginRight: 16,
  },
  planContent: {
    flex: 1,
  },
  planName: {
    ...typography.h4,
    marginBottom: 6,
    color: colors.textPrimary,
  },
  planPrice: {
    ...typography.h3,
    marginBottom: 6,
    color: colors.primary,
  },
  planDescription: {
    ...typography.bodySmall,
    color: colors.textSecondary,
  },
  buttonContainer: {
    marginTop: 24,
    marginBottom: 8,
  },
  button: {
    width: "100%",
  },
});

