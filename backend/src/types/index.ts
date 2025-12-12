// Re-export types from shared types or define backend-specific types

export interface User {
  id: string;
  email?: string;
  phone?: string;
  createdAt: string;
  subscriptionStatus?: "none" | "active" | "expired";
}

export interface Ticket {
  id: string;
  userId: string;
  regionId: string;
  type: "parking" | "traffic_minor" | "other";
  source: "photo" | "pdf" | "manual";
  fields: TicketFields;
  rawOcrText?: string;
  createdAt: string;
}

export interface TicketFields {
  violationCode?: string;
  violationDescription?: string;
  fineAmount?: number;
  currency?: string;
  issueDate?: string;
  dueDate?: string;
  locationText?: string;
  plateNumber?: string;
  vehicleMake?: string;
  vehicleModel?: string;
  citationNumber?: string;
  violationDate?: string;
}

export enum ViolationType {
  PARKING = "Parking",
  MOVING = "Moving",
  OTHER = "Other",
}

export interface TicketDetails {
  citationNumber: string;
  violationDate: string;
  fineAmount: string;
  jurisdiction: string;
  violationCode: string;
  violationDescription: string;
  violationType: ViolationType;
}

export interface Region {
  id: string;
  country: string;
  state?: string;
  city?: string;
  name: string;
  timezone: string;
  supportedTicketTypes: string[];
}

export interface Template {
  id: string;
  regionId: string;
  ticketType: "parking" | "traffic_minor";
  version: number;
  title: string;
  language: string;
  promptConfig: TemplatePromptConfig;
  staticPhrases: StaticPhrases;
  active: boolean;
}

export interface TemplatePromptConfig {
  style: "formal" | "neutral";
  includeHardshipSection: boolean;
  includeFirstOffenseMention: boolean;
  requiredSections: string[];
}

export interface StaticPhrases {
  introHint: string;
  requestDismissalHint: string;
  requestReductionHint: string;
  paymentPlanHint?: string;
}

export interface Questionnaire {
  id: string;
  templateId: string;
  steps: QuestionStep[];
}

export interface QuestionStep {
  id: string;
  order: number;
  title: string;
  description?: string;
  fields: QuestionField[];
}

export interface QuestionField {
  id: string;
  type: "single_choice" | "multi_choice" | "text" | "boolean" | "file";
  label: string;
  options?: { id: string; label: string }[];
  required: boolean;
  mapsTo: string;
}

export interface LetterDraft {
  id: string;
  userId: string;
  ticketId: string;
  templateId: string;
  questionnaireAnswers: any;
  generatedText: string;
  generatedAt: string;
  status: "preview" | "paid" | "downloaded";
  instructions?: string[];
}

export interface Payment {
  id: string;
  userId: string;
  letterDraftId?: string;
  amount: number;
  currency: string;
  status: "pending" | "succeeded" | "failed";
  createdAt: string;
}

export interface SubmissionRule {
  id: string;
  templateId: string;
  channel: "mail" | "online_portal" | "in_person";
  name: string;
  addressText?: string;
  portalUrl?: string;
  deadlineRule?: {
    daysFromIssue: number;
  };
  requires: string[];
  notes?: string;
}

export interface QuestionnaireAnswers {
  defenseReason?: string;
  evidenceDescription?: string;
  situationContext?: string;
  hasPriorOffenses?: boolean;
  circumstances?: {
    primaryReason?: string;
    details?: string;
  };
  evidence?: {
    description?: string;
  };
  priorOffenses?: {
    isFirst?: boolean;
  };
  [key: string]: any;
}

