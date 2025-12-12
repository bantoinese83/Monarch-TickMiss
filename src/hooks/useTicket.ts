import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  createTicket,
  getTicket,
  updateTicket,
  uploadTicketForOCR,
} from "../api/tickets";
import { Ticket } from "../types/models";
import { CreateTicketRequest } from "../types/api";
import { extractTicketInfo } from "../utils/ai";

export function useTicket(ticketId: string | null) {
  return useQuery({
    queryKey: ["ticket", ticketId],
    queryFn: () => getTicket(ticketId!),
    enabled: !!ticketId,
  });
}

export function useCreateTicket() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: CreateTicketRequest) => createTicket(data),
    onSuccess: (ticket) => {
      queryClient.setQueryData(["ticket", ticket.id], ticket);
    },
  });
}

export function useUpdateTicket() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      ticketId,
      fields,
    }: {
      ticketId: string;
      fields: Partial<Ticket["fields"]>;
    }) => updateTicket(ticketId, fields),
    onSuccess: (ticket) => {
      queryClient.setQueryData(["ticket", ticket.id], ticket);
    },
  });
}

export function useTicketOCR() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({
      ticketId,
      fileUri,
      mimeType,
    }: {
      ticketId: string;
      fileUri: string;
      mimeType: string;
    }) => {
      // First try local OCR
      try {
        const ticketDetails = await extractTicketInfo(fileUri);
        // Update ticket with extracted info
        const updatedTicket = await updateTicket(ticketId, {
          citationNumber: ticketDetails.citationNumber,
          violationDate: ticketDetails.violationDate,
          fineAmount: parseFloat(ticketDetails.fineAmount.replace(/[^0-9.]/g, "")) || undefined,
          violationCode: ticketDetails.violationCode,
          violationDescription: ticketDetails.violationDescription,
          locationText: ticketDetails.jurisdiction,
        });
        return updatedTicket;
      } catch (error) {
        console.error("Local OCR failed, trying server:", error);
        // Fallback to server OCR
        return uploadTicketForOCR(ticketId, fileUri, mimeType);
      }
    },
    onSuccess: (ticket) => {
      queryClient.setQueryData(["ticket", ticket.id], ticket);
    },
  });
}

