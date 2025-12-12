import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createStackNavigator } from "@react-navigation/stack";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { AppStripeProvider } from "../providers/StripeProvider";
import { RootStackParamList } from "./types";
import { Logo } from "../components/branding/Logo";
import { colors } from "../theme/colors";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 1,
      staleTime: 5 * 60 * 1000,
    },
  },
});

// Onboarding
import { WelcomeScreen } from "../screens/Onboarding/WelcomeScreen";
import { RegionSelectScreen } from "../screens/Onboarding/RegionSelectScreen";
import { DisclaimerScreen } from "../screens/Onboarding/DisclaimerScreen";

// Ticket
import { TicketTypeScreen } from "../screens/Ticket/TicketTypeScreen";
import { TicketUploadScreen } from "../screens/Ticket/TicketUploadScreen";
import { TicketReviewScreen } from "../screens/Ticket/TicketReviewScreen";

// Questionnaire
import { QuestionnaireScreen } from "../screens/Questionnaire/QuestionnaireScreen";
import { ReviewAnswersScreen } from "../screens/Questionnaire/ReviewAnswersScreen";

// Letter
import { LetterPreviewScreen } from "../screens/Letter/LetterPreviewScreen";
import { SubmissionInstructionsScreen } from "../screens/Letter/SubmissionInstructionsScreen";

// Payment
import { PaywallScreen } from "../screens/Payment/PaywallScreen";
import { CheckoutScreen } from "../screens/Payment/CheckoutScreen";
import { SuccessScreen } from "../screens/Payment/SuccessScreen";

// Auth
import { LoginScreen } from "../screens/Auth/LoginScreen";

const Stack = createStackNavigator<RootStackParamList>();

function Navigator() {
  return (
    <Stack.Navigator
        initialRouteName="Welcome"
        screenOptions={{
          headerStyle: {
            backgroundColor: colors.background,
            elevation: 0,
            shadowOpacity: 0,
            borderBottomWidth: 1,
            borderBottomColor: colors.borderLight,
          },
          headerTintColor: colors.textPrimary,
          headerTitleStyle: {
            fontWeight: "600",
            fontSize: 18,
          },
          headerBackTitleVisible: false,
        }}
      >
        <Stack.Screen
          name="Welcome"
          component={WelcomeScreen}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="RegionSelect"
          component={RegionSelectScreen}
          options={{ title: "Select Region" }}
        />
        <Stack.Screen
          name="Disclaimer"
          component={DisclaimerScreen}
          options={{ title: "Disclaimer" }}
        />
        <Stack.Screen
          name="TicketType"
          component={TicketTypeScreen}
          options={{ title: "Ticket Type" }}
        />
        <Stack.Screen
          name="TicketUpload"
          component={TicketUploadScreen}
          options={{ title: "Upload Ticket" }}
        />
        <Stack.Screen
          name="TicketReview"
          component={TicketReviewScreen}
          options={{ title: "Review Ticket" }}
        />
        <Stack.Screen
          name="Questionnaire"
          component={QuestionnaireScreen}
          options={{ title: "Questionnaire" }}
        />
        <Stack.Screen
          name="ReviewAnswers"
          component={ReviewAnswersScreen}
          options={{ title: "Review Answers" }}
        />
        <Stack.Screen
          name="LetterPreview"
          component={LetterPreviewScreen}
          options={{ title: "Your Letter" }}
        />
        <Stack.Screen
          name="SubmissionInstructions"
          component={SubmissionInstructionsScreen}
          options={{ title: "Submission Instructions" }}
        />
        <Stack.Screen
          name="Paywall"
          component={PaywallScreen}
          options={{ title: "Get Your Letter" }}
        />
        <Stack.Screen
          name="Checkout"
          component={CheckoutScreen}
          options={{ title: "Checkout" }}
        />
        <Stack.Screen
          name="Success"
          component={SuccessScreen}
          options={{ headerLeft: () => null, title: "Success" }}
        />
        <Stack.Screen
          name="Login"
          component={LoginScreen}
          options={{ title: "Login" }}
        />
      </Stack.Navigator>
  );
}

export function RootNavigator() {
  return (
    <QueryClientProvider client={queryClient}>
      <AppStripeProvider>
        <NavigationContainer>
          <Navigator />
        </NavigationContainer>
      </AppStripeProvider>
    </QueryClientProvider>
  );
}

