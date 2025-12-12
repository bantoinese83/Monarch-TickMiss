// API request/response DTOs

export interface CreateTicketRequest {
  regionId: string;
  type: "parking" | "traffic_minor" | "other";
  source: "photo" | "pdf" | "manual";
  fields?: Partial<TicketFields>;
}

export interface CreateLetterDraftRequest {
  ticketId: string;
  templateId: string;
}

export interface UpdateLetterAnswersRequest {
  answers: Record<string, any>;
}

export interface CreatePaymentIntentRequest {
  letterDraftId: string;
  planType: "one_time" | "subscription";
}

import { TicketFields } from "./models";

