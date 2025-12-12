import React, { useState } from "react";
import { View, Text, StyleSheet } from "react-native";
import { ScreenContainer } from "../../components/ui/ScreenContainer";
import { RadioGroup } from "../../components/ui/RadioGroup";
import { Button } from "../../components/ui/Button";
import { useCreateTicket } from "../../hooks/useTicket";
import { useRegion } from "../../hooks/useRegion";
import { Ionicons } from "@expo/vector-icons";
import { colors } from "../../theme/colors";
import { typography } from "../../theme/typography";
import { spacing } from "../../theme/spacing";

interface TicketTypeScreenProps {
  navigation: any;
}

export function TicketTypeScreen({ navigation }: TicketTypeScreenProps) {
  const [selectedType, setSelectedType] = useState<string | null>(null);
  const { selectedRegion } = useRegion();
  const createTicketMutation = useCreateTicket();

  const options = [
    { 
      id: "parking", 
      label: "Parking Ticket",
      description: "Meter violations, expired time, permit issues"
    },
    { 
      id: "traffic_minor", 
      label: "Speeding / Traffic Ticket",
      description: "Minor moving violations, speeding citations"
    },
    { 
      id: "other", 
      label: "Other Minor Violation",
      description: "Equipment violations, registration issues"
    },
  ];

  const handleContinue = async () => {
    if (!selectedType || !selectedRegion) return;

    try {
      const ticket = await createTicketMutation.mutateAsync({
        regionId: selectedRegion.id,
        type: selectedType as any,
        source: "manual",
      });
      navigation.navigate("TicketUpload", { ticketId: ticket.id });
    } catch (error) {
      console.error("Failed to create ticket:", error);
      alert("Failed to create ticket. Please try again.");
    }
  };

  return (
    <ScreenContainer scrollable>
      <View style={styles.header}>
        <Ionicons name="ticket-outline" size={48} color={colors.primary} style={styles.icon} />
        <Text style={styles.title}>What type of ticket did you receive?</Text>
        <Text style={styles.subtitle}>
          Select the type of violation to get started with your dispute
        </Text>
      </View>
      
      <RadioGroup
        options={options}
        selectedId={selectedType}
        onSelect={setSelectedType}
      />
      
      <View style={styles.buttonContainer}>
        <Button
          title="Continue"
          onPress={handleContinue}
          variant="primary"
          disabled={!selectedType}
          loading={createTicketMutation.isPending}
          style={styles.button}
        />
      </View>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  header: {
    alignItems: "center",
    marginBottom: 32,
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
  subtitle: {
    ...typography.body,
    textAlign: "center",
    color: colors.textSecondary,
    paddingHorizontal: spacing.base,
  },
  buttonContainer: {
    marginTop: 24,
    marginBottom: 8,
  },
  button: {
    width: "100%",
  },
});

