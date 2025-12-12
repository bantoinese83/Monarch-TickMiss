import React, { useState, useEffect } from "react";
import { View, Text, StyleSheet, Alert, Platform } from "react-native";
import Constants from "expo-constants";
import { ScreenContainer } from "../../components/ui/ScreenContainer";
import { TextInput } from "../../components/ui/TextInput";
import { Button } from "../../components/ui/Button";
import { useCreatePaymentIntent } from "../../hooks/usePayment";
import { Ionicons } from "@expo/vector-icons";
import { colors } from "../../theme/colors";
import { typography } from "../../theme/typography";
import { spacing, layout } from "../../theme/spacing";

// Conditionally import Stripe
let useStripe: any = null;
try {
  const isExpoGo = Constants.executionEnvironment === "storeClient";
  if (!isExpoGo) {
    const stripeModule = require("@stripe/stripe-react-native");
    useStripe = stripeModule.useStripe;
  }
} catch (error) {
  console.log("Stripe hooks not available");
}

interface CheckoutScreenProps {
  navigation: any;
  route: { params: { draftId: string; planType: string } };
}

export function CheckoutScreen({ navigation, route }: CheckoutScreenProps) {
  const { draftId, planType } = route.params;
  const [email, setEmail] = useState("");
  const isExpoGo = Constants.executionEnvironment === "storeClient";
  const stripe = useStripe ? useStripe() : null;
  const createPaymentIntentMutation = useCreatePaymentIntent();
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    // Initialize payment sheet when email changes
    if (email.trim()) {
      initializePaymentSheet();
    }
  }, [email]);

  const initializePaymentSheet = async () => {
    if (!stripe || isExpoGo) {
      return; // Stripe not available in Expo Go
    }

    try {
      const result = await createPaymentIntentMutation.mutateAsync({
        letterDraftId: draftId,
        planType: planType as any,
      });

      const { error } = await stripe.initPaymentSheet({
        merchantDisplayName: "Monarch TickMiss",
        paymentIntentClientSecret: result.clientSecret,
        defaultBillingDetails: {
          email: email.trim() || undefined,
        },
        allowsDelayedPaymentMethods: true,
        appearance: {
          colors: {
            primary: colors.primary,
          },
        },
      });

      if (error) {
        console.error("Payment sheet initialization error:", error);
      }
    } catch (error) {
      console.error("Failed to initialize payment:", error);
    }
  };

  const handlePayment = async () => {
    if (!email.trim()) {
      Alert.alert("Email Required", "Please enter your email address");
      return;
    }

    // In Expo Go, simulate payment success for testing
    if (isExpoGo || !stripe) {
      Alert.alert(
        "Development Mode",
        "Stripe requires a development build. Simulating payment success for testing.",
        [
          {
            text: "OK",
            onPress: async () => {
              try {
                const result = await createPaymentIntentMutation.mutateAsync({
                  letterDraftId: draftId,
                  planType: planType as any,
                });
                navigation.navigate("Success", { draftId, paymentId: result.paymentId });
              } catch (error: any) {
                Alert.alert("Error", error.message || "Please try again.");
              }
            },
          },
        ]
      );
      return;
    }

    setLoading(true);
    try {
      // Reinitialize with email if needed
      await initializePaymentSheet();

      const { error } = await stripe.presentPaymentSheet();

      if (error) {
        if (error.code !== "Canceled") {
          Alert.alert("Payment Error", error.message || "Payment failed. Please try again.");
        }
      } else {
        // Payment succeeded
        const result = await createPaymentIntentMutation.mutateAsync({
          letterDraftId: draftId,
          planType: planType as any,
        });
        navigation.navigate("Success", { draftId, paymentId: result.paymentId });
      }
    } catch (error: any) {
      console.error("Payment failed:", error);
      Alert.alert("Payment Failed", error.message || "Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const footer = (
    <Button
      title="Complete Payment"
      onPress={handlePayment}
      variant="primary"
      loading={loading || createPaymentIntentMutation.isPending}
      style={styles.button}
    />
  );

  return (
    <ScreenContainer scrollable footer={footer}>
      <View style={styles.header}>
        <Ionicons name="card-outline" size={48} color={colors.primary} style={styles.icon} />
        <Text style={styles.title}>Checkout</Text>
        <Text style={styles.subtitle}>
          Secure payment powered by Stripe
        </Text>
      </View>

      <View style={styles.form}>
        <View style={styles.inputWrapper}>
          <Ionicons 
            name="mail-outline" 
            size={20} 
            color={colors.textSecondary} 
            style={styles.inputIcon}
          />
          <TextInput
            label="Email"
            value={email}
            onChangeText={setEmail}
            placeholder="your@email.com"
            keyboardType="email-address"
            inputStyle={styles.inputWithIcon}
          />
        </View>

        <View style={styles.paymentInfoCard}>
          <View style={styles.paymentInfoHeader}>
            <Ionicons name="shield-checkmark" size={24} color={colors.success} />
            <Text style={styles.paymentInfoTitle}>Secure Payment</Text>
          </View>
          {isExpoGo ? (
            <>
              <Text style={styles.paymentInfoText}>
                <Text style={styles.warningText}>Development Mode:</Text> Stripe requires a development build. In Expo Go, payment will be simulated for testing purposes.
              </Text>
              <View style={styles.devModeBadge}>
                <Ionicons name="information-circle" size={16} color={colors.warning} />
                <Text style={styles.devModeText}>Expo Go - Payment Simulation</Text>
              </View>
            </>
          ) : (
            <>
              <Text style={styles.paymentInfoText}>
                Your payment is processed securely through Stripe. We accept all major credit cards, Apple Pay, and Google Pay.
              </Text>
              <View style={styles.paymentMethods}>
                <Ionicons name="card" size={32} color={colors.textTertiary} />
                <Ionicons name="logo-apple" size={32} color={colors.textTertiary} />
                <Ionicons name="logo-google" size={32} color={colors.textTertiary} />
              </View>
            </>
          )}
        </View>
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
  subtitle: {
    ...typography.body,
    textAlign: "center",
    color: colors.textSecondary,
  },
  form: {
    gap: spacing.lg,
  },
  inputWrapper: {
    position: "relative",
  },
  inputIcon: {
    position: "absolute",
    left: 16,
    top: 44,
    zIndex: 1,
  },
  inputWithIcon: {
    paddingLeft: 48,
  } as any,
  paymentInfoCard: {
    backgroundColor: colors.successLight,
    borderRadius: layout.borderRadius.lg,
    padding: layout.cardPadding,
    borderWidth: 1,
    borderColor: colors.success + "30",
    gap: spacing.base,
  },
  paymentInfoHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.sm,
  },
  paymentInfoTitle: {
    ...typography.h4,
    color: colors.textPrimary,
  },
  paymentInfoText: {
    ...typography.bodySmall,
    color: colors.textSecondary,
    lineHeight: 20,
  },
  paymentMethods: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.base,
    marginTop: spacing.sm,
  },
  warningText: {
    fontWeight: "700",
    color: colors.warning,
  },
  devModeBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.sm,
    backgroundColor: colors.warningLight,
    padding: spacing.base,
    borderRadius: layout.borderRadius.md,
    marginTop: spacing.base,
    borderWidth: 1,
    borderColor: colors.warning + "30",
  },
  devModeText: {
    ...typography.caption,
    color: colors.warning,
    fontWeight: "600",
  },
  button: {
    width: "100%",
  },
});

