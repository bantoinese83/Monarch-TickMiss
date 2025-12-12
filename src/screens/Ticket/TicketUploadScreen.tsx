import React, { useState } from "react";
import { View, Text, StyleSheet, Alert } from "react-native";
import * as ImagePicker from "expo-image-picker";
import * as DocumentPicker from "expo-document-picker";
import { ScreenContainer } from "../../components/ui/ScreenContainer";
import { TicketUploadCard } from "../../components/ticket/TicketUploadCard";
import { Button } from "../../components/ui/Button";
import { useTicketOCR, useTicket } from "../../hooks/useTicket";
import { Ionicons } from "@expo/vector-icons";
import { colors } from "../../theme/colors";
import { typography } from "../../theme/typography";
import { spacing } from "../../theme/spacing";

interface TicketUploadScreenProps {
  navigation: any;
  route: { params: { ticketId: string } };
}

export function TicketUploadScreen({ navigation, route }: TicketUploadScreenProps) {
  const { ticketId } = route.params;
  const [imageUri, setImageUri] = useState<string | undefined>();
  const { data: ticket } = useTicket(ticketId);
  const ocrMutation = useTicketOCR();

  const requestPermissions = async () => {
    const { status } = await ImagePicker.requestCameraPermissionsAsync();
    if (status !== "granted") {
      Alert.alert("Permission needed", "Camera permission is required to take photos.");
      return false;
    }
    return true;
  };

  const handleTakePhoto = async () => {
    const hasPermission = await requestPermissions();
    if (!hasPermission) return;

    const result = await ImagePicker.launchCameraAsync({
      mediaTypes: ['images'],
      allowsEditing: true,
      quality: 0.8,
    });

    if (!result.canceled && result.assets[0]) {
      const uri = result.assets[0].uri;
      setImageUri(uri);
      await processImage(uri, "image/jpeg");
    }
  };

  const handleUploadFile = async () => {
    const result = await DocumentPicker.getDocumentAsync({
      type: ["image/*", "application/pdf"],
      copyToCacheDirectory: true,
    });

    if (!result.canceled && result.assets[0]) {
      const uri = result.assets[0].uri;
      const mimeType = result.assets[0].mimeType || "image/jpeg";
      setImageUri(uri);
      await processImage(uri, mimeType);
    }
  };

  const processImage = async (uri: string, mimeType: string) => {
    try {
      await ocrMutation.mutateAsync({
        ticketId,
        fileUri: uri,
        mimeType,
      });
      // Navigate to review after OCR
      setTimeout(() => {
        navigation.navigate("TicketReview", { ticketId });
      }, 500);
    } catch (error) {
      console.error("OCR failed:", error);
      Alert.alert("Error", "Failed to process ticket. You can still enter details manually.");
      navigation.navigate("TicketReview", { ticketId });
    }
  };

  const handleContinue = () => {
    navigation.navigate("TicketReview", { ticketId });
  };

  return (
    <ScreenContainer scrollable>
      <View style={styles.header}>
        <Ionicons name="camera-outline" size={48} color={colors.primary} style={styles.icon} />
        <Text style={styles.title}>Upload Your Ticket</Text>
        <Text style={styles.description}>
          Take a photo or upload a PDF of your ticket. We'll extract the details automatically.
        </Text>
      </View>

      <TicketUploadCard
        imageUri={imageUri}
        onTakePhoto={handleTakePhoto}
        onUploadFile={handleUploadFile}
        onRemove={() => setImageUri(undefined)}
      />

      {ocrMutation.isPending && (
        <Text style={styles.processing}>Processing ticket...</Text>
      )}

      <View style={styles.buttonContainer}>
        <Button
          title={imageUri ? "Continue" : "Skip and Enter Manually"}
          onPress={handleContinue}
          variant={imageUri ? "primary" : "outline"}
          disabled={ocrMutation.isPending}
          style={styles.button}
        />
      </View>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  header: {
    alignItems: "center",
    marginBottom: 24,
  },
  icon: {
    marginBottom: 16,
  },
  title: {
    ...typography.h3,
    textAlign: "center",
    marginBottom: 8,
    color: colors.textPrimary,
  },
  description: {
    ...typography.body,
    textAlign: "center",
    color: colors.textSecondary,
    marginBottom: spacing.xxl,
    paddingHorizontal: spacing.base,
  },
  processing: {
    textAlign: "center",
    color: colors.primary,
    ...typography.bodySmall,
    marginBottom: 16,
  },
  buttonContainer: {
    marginTop: 24,
    marginBottom: 8,
  },
  button: {
    width: "100%",
  },
});

