import { apiClient } from "./client";
import { Ticket } from "../types/models";
import { CreateTicketRequest } from "../types/api";

export async function createTicket(data: CreateTicketRequest): Promise<Ticket> {
  return apiClient.post<Ticket>("/tickets", data);
}

export async function getTicket(ticketId: string): Promise<Ticket> {
  return apiClient.get<Ticket>(`/tickets/${ticketId}`);
}

export async function updateTicket(
  ticketId: string,
  fields: Partial<Ticket["fields"]>
): Promise<Ticket> {
  return apiClient.put<Ticket>(`/tickets/${ticketId}`, { fields });
}

export async function uploadTicketForOCR(
  ticketId: string,
  fileUri: string,
  mimeType: string
): Promise<Ticket> {
  // For file upload, we'll need FormData
  const formData = new FormData();
  formData.append("file", {
    uri: fileUri,
    type: mimeType,
    name: "ticket.jpg",
  } as any);

  const token = await import("./client").then((m) => m.getAuthToken());
  const headers: HeadersInit = {};
  if (token) {
    headers["Authorization"] = `Bearer ${token}`;
  }

  const response = await fetch(
    `${(await import("../config/env")).API_BASE_URL}/tickets/${ticketId}/ocr`,
    {
      method: "POST",
      headers,
      body: formData,
    }
  );

  if (!response.ok) {
    throw new Error(`OCR upload failed: ${response.status}`);
  }

  return response.json();
}

