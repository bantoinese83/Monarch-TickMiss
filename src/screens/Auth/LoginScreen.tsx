import React, { useState } from "react";
import { View, Text, StyleSheet } from "react-native";
import { ScreenContainer } from "../../components/ui/ScreenContainer";
import { TextInput } from "../../components/ui/TextInput";
import { Button } from "../../components/ui/Button";
import { useAuth } from "../../hooks/useAuth";
import { Logo } from "../../components/branding/Logo";
import { Ionicons } from "@expo/vector-icons";
import { colors } from "../../theme/colors";
import { typography } from "../../theme/typography";
import { spacing, layout } from "../../theme/spacing";

interface LoginScreenProps {
  navigation: any;
}

export function LoginScreen({ navigation }: LoginScreenProps) {
  const [email, setEmail] = useState("");
  const { anonymousLogin } = useAuth();
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = async () => {
    setIsLoading(true);
    try {
      await anonymousLogin();
      navigation.navigate("RegionSelect");
    } catch (error: any) {
      console.error("Login failed:", error);
      alert(
        error.message || 
        "Login failed. Make sure the backend server is running and accessible."
      );
    } finally {
      setIsLoading(false);
    }
  };

  const footer = (
    <View style={styles.footerActions}>
      <Button
        title="Continue as Guest"
        onPress={handleLogin}
        variant="primary"
        loading={isLoading}
        style={styles.button}
      />
      <Button
        title="Back"
        onPress={() => navigation.goBack()}
        variant="outline"
        style={styles.backButton}
      />
    </View>
  );

  return (
    <ScreenContainer scrollable footer={footer}>
      <View style={styles.header}>
        <Logo size="large" showText={true} />
        <Text style={styles.title}>Welcome Back</Text>
        <Text style={styles.description}>
          Sign in to continue or create an account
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
            label="Email (optional)"
            value={email}
            onChangeText={setEmail}
            placeholder="your@email.com"
            keyboardType="email-address"
            inputStyle={styles.inputWithIcon}
          />
        </View>

        <View style={styles.guestInfo}>
          <Ionicons name="information-circle-outline" size={20} color={colors.info} />
          <Text style={styles.guestInfoText}>
            Continue as guest to get started immediately
          </Text>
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
  title: {
    ...typography.h2,
    textAlign: "center",
    marginTop: spacing.lg,
    marginBottom: spacing.sm,
    color: colors.textPrimary,
  },
  description: {
    ...typography.body,
    textAlign: "center",
    color: colors.textSecondary,
    paddingHorizontal: spacing.xl,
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
  guestInfo: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.sm,
    backgroundColor: colors.infoLight,
    padding: spacing.base,
    borderRadius: layout.borderRadius.md,
    borderWidth: 1,
    borderColor: colors.info + "30",
  },
  guestInfoText: {
    ...typography.bodySmall,
    flex: 1,
    color: colors.textSecondary,
  },
  footerActions: {
    gap: spacing.base,
  },
  button: {
    width: "100%",
  },
  backButton: {
    width: "100%",
  },
});

