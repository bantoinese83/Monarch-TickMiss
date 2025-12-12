import Constants from "expo-constants";

export const API_BASE_URL =
  Constants.expoConfig?.extra?.API_BASE_URL ||
  process.env.EXPO_PUBLIC_API_BASE_URL ||
  "https://api.example.com";

export const GOOGLE_GENAI_API_KEY =
  Constants.expoConfig?.extra?.GOOGLE_GENAI_API_KEY ||
  process.env.EXPO_PUBLIC_GOOGLE_GENAI_API_KEY ||
  "";

export const STRIPE_PUBLISHABLE_KEY =
  Constants.expoConfig?.extra?.STRIPE_PUBLISHABLE_KEY ||
  process.env.EXPO_PUBLIC_STRIPE_PUBLISHABLE_KEY ||
  "";

