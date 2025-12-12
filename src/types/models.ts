// User
export interface User {
  id: string;
  email?: string;
  phone?: string;
  createdAt: string;
  subscriptionStatus?: "none" | "active" | "expired";
}

// Ticket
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

// Region / Jurisdiction
export interface Region {
  id: string;
  country: string;
  state?: string;
  city?: string;
  name: string; // "Los Angeles, CA"
  timezone: string;
  supportedTicketTypes: string[]; // ["parking","traffic_minor"]
}

// Template (letter template configuration)
export interface Template {
  id: string;
  regionId: string;
  ticketType: "parking" | "traffic_minor";
  version: number;
  title: string; // "Parking ticket dispute - LA"
  language: string; // "en-US"
  promptConfig: TemplatePromptConfig;
  staticPhrases: StaticPhrases;
  active: boolean;
}

export interface TemplatePromptConfig {
  style: "formal" | "neutral";
  includeHardshipSection: boolean;
  includeFirstOffenseMention: boolean;
  requiredSections: string[]; // ["intro","facts","evidence","request","closing"]
}

export interface StaticPhrases {
  introHint: string;
  requestDismissalHint: string;
  requestReductionHint: string;
  paymentPlanHint?: string;
}

// Questionnaire definition per template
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
  mapsTo: string; // path into a structured payload for LLM
}

// Questionnaire Answers
export interface QuestionnaireAnswers {
  defenseReason: string;
  evidenceDescription: string;
  situationContext: string;
  hasPriorOffenses: boolean;
  [key: string]: any; // Allow additional fields
}

// Letter draft
export interface LetterDraft {
  id: string;
  userId: string;
  ticketId: string;
  templateId: string;
  questionnaireAnswers: QuestionnaireAnswers;
  generatedText: string;
  generatedAt: string;
  status: "preview" | "paid" | "downloaded";
  instructions?: string[];
}

// Submission rules per region/template
export interface SubmissionRule {
  id: string;
  templateId: string;
  channel: "mail" | "online_portal" | "in_person";
  name: string; // "Mailing address"
  addressText?: string;
  portalUrl?: string;
  deadlineRule?: {
    daysFromIssue: number;
  };
  requires: string[]; // ["ticket_copy","photos","id_copy"]
  notes?: string;
}

// Payment (simplified)
export interface Payment {
  id: string;
  userId: string;
  letterDraftId?: string;
  amount: number;
  currency: string;
  status: "pending" | "succeeded" | "failed";
  createdAt: string;
}

