import React from "react";
import { View, Text, StyleSheet, Image, TouchableOpacity } from "react-native";
import { Button } from "../ui/Button";
import { Ionicons } from "@expo/vector-icons";
import { colors } from "../../theme/colors";
import { typography } from "../../theme/typography";
import { spacing, layout } from "../../theme/spacing";

interface TicketUploadCardProps {
  imageUri?: string;
  onTakePhoto: () => void;
  onUploadFile: () => void;
  onRemove?: () => void;
}

export function TicketUploadCard({
  imageUri,
  onTakePhoto,
  onUploadFile,
  onRemove,
}: TicketUploadCardProps) {
  if (imageUri) {
    return (
      <View style={styles.container}>
        <Image source={{ uri: imageUri }} style={styles.image} />
        {onRemove && (
          <TouchableOpacity style={styles.removeButton} onPress={onRemove}>
            <Text style={styles.removeText}>Remove</Text>
          </TouchableOpacity>
        )}
      </View>
    );
  }

  return (
    <View style={styles.uploadContainer}>
      <View style={styles.uploadIconContainer}>
        <Ionicons name="cloud-upload-outline" size={48} color={colors.primary} />
      </View>
      <Text style={styles.uploadTitle}>Upload Your Ticket</Text>
      <Text style={styles.uploadDescription}>
        Take a photo or upload a PDF of your ticket
      </Text>
      <View style={styles.buttonContainer}>
        <Button
          title="Take Photo"
          onPress={onTakePhoto}
          variant="primary"
          style={styles.button}
        />
        <Button
          title="Upload File"
          onPress={onUploadFile}
          variant="outline"
          style={styles.button}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: spacing.lg,
  },
  image: {
    width: "100%",
    height: 300,
    borderRadius: layout.borderRadius.lg,
    resizeMode: "contain",
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.borderLight,
  },
  removeButton: {
    marginTop: spacing.base,
    alignSelf: "flex-start",
    padding: spacing.sm,
  },
  removeText: {
    color: colors.error,
    ...typography.body,
    fontWeight: "600",
  },
  uploadContainer: {
    borderWidth: 2,
    borderColor: colors.border,
    borderStyle: "dashed",
    borderRadius: layout.borderRadius.lg,
    padding: spacing.xxl,
    alignItems: "center",
    marginBottom: spacing.lg,
    backgroundColor: colors.surface,
  },
  uploadIconContainer: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: colors.primaryLight + "15",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: spacing.base,
  },
  uploadTitle: {
    ...typography.h4,
    marginBottom: spacing.sm,
    color: colors.textPrimary,
    textAlign: "center",
  },
  uploadDescription: {
    ...typography.bodySmall,
    color: colors.textSecondary,
    marginBottom: spacing.xl,
    textAlign: "center",
  },
  buttonContainer: {
    width: "100%",
    gap: spacing.base,
  },
  button: {
    width: "100%",
  },
});

