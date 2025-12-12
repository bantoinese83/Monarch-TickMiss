import React from "react";
import { Platform } from "react-native";
import Constants from "expo-constants";
import { STRIPE_PUBLISHABLE_KEY } from "../config/env";

// Only import Stripe if we're in a development build (not Expo Go)
let StripeProvider: any = null;
try {
  // Check if we're in Expo Go
  const isExpoGo = Constants.executionEnvironment === "storeClient";
  
  if (!isExpoGo) {
    // Only import in development/production builds
    const stripeModule = require("@stripe/stripe-react-native");
    StripeProvider = stripeModule.StripeProvider;
  }
} catch (error) {
  // Stripe not available (Expo Go or not installed)
  console.log("Stripe native module not available - running in Expo Go or development mode");
}

interface AppStripeProviderProps {
  children: React.ReactElement;
}

export function AppStripeProvider({ children }: AppStripeProviderProps) {
  // Check if we're in Expo Go
  const isExpoGo = Constants.executionEnvironment === "storeClient";
  
  if (isExpoGo || !StripeProvider || !STRIPE_PUBLISHABLE_KEY) {
    if (isExpoGo) {
      console.warn("Stripe requires a development build. Payment features will be limited in Expo Go.");
    } else if (!STRIPE_PUBLISHABLE_KEY) {
      console.warn("Stripe publishable key not set. Payment features will not work.");
    }
    return children;
  }

  return (
    <StripeProvider
      publishableKey={STRIPE_PUBLISHABLE_KEY}
      merchantIdentifier="merchant.com.monarch.tickmiss"
    >
      {children}
    </StripeProvider>
  );
}

