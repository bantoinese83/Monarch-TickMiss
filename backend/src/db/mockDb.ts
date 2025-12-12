// In-memory mock database for development
// In production, replace with actual database (PostgreSQL, MongoDB, etc.)

import { User, Ticket, Region, Template, Questionnaire, LetterDraft, Payment } from "../types";

export const db = {
  users: new Map<string, User>(),
  tickets: new Map<string, Ticket>(),
  regions: new Map<string, Region>(),
  templates: new Map<string, Template>(),
  questionnaires: new Map<string, Questionnaire>(),
  letterDrafts: new Map<string, LetterDraft>(),
  payments: new Map<string, Payment>(),
};

// Seed some initial data
export function seedDatabase() {
  // Seed Ohio regions
  const columbusRegion: Region = {
    id: "region-oh-columbus",
    country: "US",
    state: "OH",
    city: "Columbus",
    name: "Columbus, OH",
    timezone: "America/New_York",
    supportedTicketTypes: ["parking", "traffic_minor"],
  };
  db.regions.set(columbusRegion.id, columbusRegion);

  const clevelandRegion: Region = {
    id: "region-oh-cleveland",
    country: "US",
    state: "OH",
    city: "Cleveland",
    name: "Cleveland, OH",
    timezone: "America/New_York",
    supportedTicketTypes: ["parking", "traffic_minor"],
  };
  db.regions.set(clevelandRegion.id, clevelandRegion);

  const cincinnatiRegion: Region = {
    id: "region-oh-cincinnati",
    country: "US",
    state: "OH",
    city: "Cincinnati",
    name: "Cincinnati, OH",
    timezone: "America/New_York",
    supportedTicketTypes: ["parking", "traffic_minor"],
  };
  db.regions.set(cincinnatiRegion.id, cincinnatiRegion);

  const toledoRegion: Region = {
    id: "region-oh-toledo",
    country: "US",
    state: "OH",
    city: "Toledo",
    name: "Toledo, OH",
    timezone: "America/New_York",
    supportedTicketTypes: ["parking", "traffic_minor"],
  };
  db.regions.set(toledoRegion.id, toledoRegion);

  const akronRegion: Region = {
    id: "region-oh-akron",
    country: "US",
    state: "OH",
    city: "Akron",
    name: "Akron, OH",
    timezone: "America/New_York",
    supportedTicketTypes: ["parking", "traffic_minor"],
  };
  db.regions.set(akronRegion.id, akronRegion);

  const daytonRegion: Region = {
    id: "region-oh-dayton",
    country: "US",
    state: "OH",
    city: "Dayton",
    name: "Dayton, OH",
    timezone: "America/New_York",
    supportedTicketTypes: ["parking", "traffic_minor"],
  };
  db.regions.set(daytonRegion.id, daytonRegion);

  const ohioStateRegion: Region = {
    id: "region-oh-state",
    country: "US",
    state: "OH",
    name: "Ohio (Statewide)",
    timezone: "America/New_York",
    supportedTicketTypes: ["parking", "traffic_minor"],
  };
  db.regions.set(ohioStateRegion.id, ohioStateRegion);

  // Seed Ohio templates - Columbus
  const columbusParkingTemplate: Template = {
    id: "template-oh-columbus-parking",
    regionId: columbusRegion.id,
    ticketType: "parking",
    version: 1,
    title: "Parking ticket dispute - Columbus, OH",
    language: "en-US",
    promptConfig: {
      style: "formal",
      includeHardshipSection: true,
      includeFirstOffenseMention: true,
      requiredSections: ["intro", "facts", "evidence", "request", "closing"],
    },
    staticPhrases: {
      introHint: "I am writing to respectfully contest the parking citation issued by the City of Columbus.",
      requestDismissalHint: "I respectfully request that this citation be dismissed given the circumstances described below.",
      requestReductionHint: "If dismissal is not possible, I respectfully request a reduction of the fine amount.",
      paymentPlanHint: "If a reduction or dismissal is not possible, I request consideration of a payment plan.",
    },
    active: true,
  };
  db.templates.set(columbusParkingTemplate.id, columbusParkingTemplate);

  const columbusTrafficTemplate: Template = {
    id: "template-oh-columbus-traffic",
    regionId: columbusRegion.id,
    ticketType: "traffic_minor",
    version: 1,
    title: "Traffic ticket dispute - Columbus, OH",
    language: "en-US",
    promptConfig: {
      style: "formal",
      includeHardshipSection: true,
      includeFirstOffenseMention: true,
      requiredSections: ["intro", "facts", "evidence", "request", "closing"],
    },
    staticPhrases: {
      introHint: "I am writing to respectfully contest the traffic citation issued by the City of Columbus.",
      requestDismissalHint: "I respectfully request that this citation be dismissed given the circumstances described below.",
      requestReductionHint: "If dismissal is not possible, I respectfully request a reduction of the fine and points.",
      paymentPlanHint: "If a reduction or dismissal is not possible, I request consideration of a payment plan or traffic school option.",
    },
    active: true,
  };
  db.templates.set(columbusTrafficTemplate.id, columbusTrafficTemplate);

  // Cleveland templates
  const clevelandParkingTemplate: Template = {
    id: "template-oh-cleveland-parking",
    regionId: clevelandRegion.id,
    ticketType: "parking",
    version: 1,
    title: "Parking ticket dispute - Cleveland, OH",
    language: "en-US",
    promptConfig: {
      style: "formal",
      includeHardshipSection: true,
      includeFirstOffenseMention: true,
      requiredSections: ["intro", "facts", "evidence", "request", "closing"],
    },
    staticPhrases: {
      introHint: "I am writing to respectfully contest the parking citation issued by the City of Cleveland.",
      requestDismissalHint: "I respectfully request that this citation be dismissed given the circumstances described below.",
      requestReductionHint: "If dismissal is not possible, I respectfully request a reduction of the fine amount.",
      paymentPlanHint: "If a reduction or dismissal is not possible, I request consideration of a payment plan.",
    },
    active: true,
  };
  db.templates.set(clevelandParkingTemplate.id, clevelandParkingTemplate);

  // Cincinnati templates
  const cincinnatiParkingTemplate: Template = {
    id: "template-oh-cincinnati-parking",
    regionId: cincinnatiRegion.id,
    ticketType: "parking",
    version: 1,
    title: "Parking ticket dispute - Cincinnati, OH",
    language: "en-US",
    promptConfig: {
      style: "formal",
      includeHardshipSection: true,
      includeFirstOffenseMention: true,
      requiredSections: ["intro", "facts", "evidence", "request", "closing"],
    },
    staticPhrases: {
      introHint: "I am writing to respectfully contest the parking citation issued by the City of Cincinnati.",
      requestDismissalHint: "I respectfully request that this citation be dismissed given the circumstances described below.",
      requestReductionHint: "If dismissal is not possible, I respectfully request a reduction of the fine amount.",
      paymentPlanHint: "If a reduction or dismissal is not possible, I request consideration of a payment plan.",
    },
    active: true,
  };
  db.templates.set(cincinnatiParkingTemplate.id, cincinnatiParkingTemplate);

  // Ohio Statewide template
  const ohioStateParkingTemplate: Template = {
    id: "template-oh-state-parking",
    regionId: ohioStateRegion.id,
    ticketType: "parking",
    version: 1,
    title: "Parking ticket dispute - Ohio",
    language: "en-US",
    promptConfig: {
      style: "formal",
      includeHardshipSection: true,
      includeFirstOffenseMention: true,
      requiredSections: ["intro", "facts", "evidence", "request", "closing"],
    },
    staticPhrases: {
      introHint: "I am writing to respectfully contest the parking citation described below.",
      requestDismissalHint: "I respectfully request that this citation be dismissed given the circumstances described below.",
      requestReductionHint: "If dismissal is not possible, I respectfully request a reduction of the fine amount.",
      paymentPlanHint: "If a reduction or dismissal is not possible, I request consideration of a payment plan.",
    },
    active: true,
  };
  db.templates.set(ohioStateParkingTemplate.id, ohioStateParkingTemplate);

  const ohioStateTrafficTemplate: Template = {
    id: "template-oh-state-traffic",
    regionId: ohioStateRegion.id,
    ticketType: "traffic_minor",
    version: 1,
    title: "Traffic ticket dispute - Ohio",
    language: "en-US",
    promptConfig: {
      style: "formal",
      includeHardshipSection: true,
      includeFirstOffenseMention: true,
      requiredSections: ["intro", "facts", "evidence", "request", "closing"],
    },
    staticPhrases: {
      introHint: "I am writing to respectfully contest the traffic citation described below.",
      requestDismissalHint: "I respectfully request that this citation be dismissed given the circumstances described below.",
      requestReductionHint: "If dismissal is not possible, I respectfully request a reduction of the fine and points, or consideration for traffic school.",
      paymentPlanHint: "If a reduction or dismissal is not possible, I request consideration of a payment plan or traffic school option.",
    },
    active: true,
  };
  db.templates.set(ohioStateTrafficTemplate.id, ohioStateTrafficTemplate);

  // Seed questionnaires for Ohio templates
  const columbusParkingQuestionnaire: Questionnaire = {
    id: "questionnaire-oh-columbus-parking",
    templateId: columbusParkingTemplate.id,
    steps: [
      {
        id: "step-1",
        order: 1,
        title: "What were the circumstances?",
        description: "Tell us what happened when you received the parking ticket in Columbus",
        fields: [
          {
            id: "defenseReason",
            type: "single_choice",
            label: "Primary reason for disputing",
            options: [
              { id: "signage_unclear", label: "Signage unclear or missing" },
              { id: "meter_broken", label: "Meter broken / machine not working" },
              { id: "parked_legally", label: "Parked legally with valid permit" },
              { id: "emergency", label: "Emergency / medical situation" },
              { id: "wrong_info", label: "Incorrect plate/vehicle info on ticket" },
              { id: "time_expired", label: "Time had not expired when ticket was issued" },
              { id: "other", label: "Other" },
            ],
            required: true,
            mapsTo: "circumstances.primaryReason",
          },
          {
            id: "situationContext",
            type: "text",
            label: "Please describe the situation in detail",
            required: true,
            mapsTo: "circumstances.details",
          },
        ],
      },
      {
        id: "step-2",
        order: 2,
        title: "Do you have evidence?",
        fields: [
          {
            id: "evidenceDescription",
            type: "text",
            label: "Describe any evidence you have (photos, receipts, witnesses, dashcam, etc.)",
            required: false,
            mapsTo: "evidence.description",
          },
          {
            id: "hasPriorOffenses",
            type: "boolean",
            label: "Is this your first parking offense in Columbus?",
            required: true,
            mapsTo: "priorOffenses.isFirst",
          },
        ],
      },
      {
        id: "step-3",
        order: 3,
        title: "Additional Information",
        fields: [
          {
            id: "hardship",
            type: "boolean",
            label: "Will this fine cause you financial hardship?",
            required: false,
            mapsTo: "hardship.claimsHardship",
          },
          {
            id: "hardshipDetails",
            type: "text",
            label: "If yes, please briefly explain",
            required: false,
            mapsTo: "hardship.details",
          },
        ],
      },
    ],
  };
  db.questionnaires.set(columbusParkingQuestionnaire.id, columbusParkingQuestionnaire);

  const columbusTrafficQuestionnaire: Questionnaire = {
    id: "questionnaire-oh-columbus-traffic",
    templateId: columbusTrafficTemplate.id,
    steps: [
      {
        id: "step-1",
        order: 1,
        title: "What were the circumstances?",
        description: "Tell us what happened when you received the traffic citation",
        fields: [
          {
            id: "defenseReason",
            type: "single_choice",
            label: "Primary reason for disputing",
            options: [
              { id: "speed_incorrect", label: "Speed reading was incorrect" },
              { id: "signage_unclear", label: "Speed limit sign unclear or missing" },
              { id: "emergency", label: "Emergency situation (medical, avoiding accident)" },
              { id: "wrong_vehicle", label: "Wrong vehicle identified" },
              { id: "equipment_failure", label: "Vehicle equipment failure (brakes, etc.)" },
              { id: "other", label: "Other" },
            ],
            required: true,
            mapsTo: "circumstances.primaryReason",
          },
          {
            id: "situationContext",
            type: "text",
            label: "Please describe the situation in detail",
            required: true,
            mapsTo: "circumstances.details",
          },
        ],
      },
      {
        id: "step-2",
        order: 2,
        title: "Evidence and History",
        fields: [
          {
            id: "evidenceDescription",
            type: "text",
            label: "Describe any evidence you have (dashcam, photos, witnesses, etc.)",
            required: false,
            mapsTo: "evidence.description",
          },
          {
            id: "hasPriorOffenses",
            type: "boolean",
            label: "Is this your first traffic offense in Ohio?",
            required: true,
            mapsTo: "priorOffenses.isFirst",
          },
        ],
      },
    ],
  };
  db.questionnaires.set(columbusTrafficQuestionnaire.id, columbusTrafficQuestionnaire);

  const clevelandParkingQuestionnaire: Questionnaire = {
    id: "questionnaire-oh-cleveland-parking",
    templateId: clevelandParkingTemplate.id,
    steps: [
      {
        id: "step-1",
        order: 1,
        title: "What were the circumstances?",
        description: "Tell us what happened when you received the parking ticket in Cleveland",
        fields: [
          {
            id: "defenseReason",
            type: "single_choice",
            label: "Primary reason for disputing",
            options: [
              { id: "signage_unclear", label: "Signage unclear or missing" },
              { id: "meter_broken", label: "Meter broken / machine not working" },
              { id: "parked_legally", label: "Parked legally with valid permit" },
              { id: "emergency", label: "Emergency / medical situation" },
              { id: "wrong_info", label: "Incorrect plate/vehicle info on ticket" },
              { id: "other", label: "Other" },
            ],
            required: true,
            mapsTo: "circumstances.primaryReason",
          },
          {
            id: "situationContext",
            type: "text",
            label: "Please describe the situation in detail",
            required: true,
            mapsTo: "circumstances.details",
          },
        ],
      },
      {
        id: "step-2",
        order: 2,
        title: "Evidence",
        fields: [
          {
            id: "evidenceDescription",
            type: "text",
            label: "Describe any evidence you have",
            required: false,
            mapsTo: "evidence.description",
          },
          {
            id: "hasPriorOffenses",
            type: "boolean",
            label: "Is this your first parking offense?",
            required: true,
            mapsTo: "priorOffenses.isFirst",
          },
        ],
      },
    ],
  };
  db.questionnaires.set(clevelandParkingQuestionnaire.id, clevelandParkingQuestionnaire);

  const cincinnatiParkingQuestionnaire: Questionnaire = {
    id: "questionnaire-oh-cincinnati-parking",
    templateId: cincinnatiParkingTemplate.id,
    steps: [
      {
        id: "step-1",
        order: 1,
        title: "What were the circumstances?",
        description: "Tell us what happened when you received the parking ticket in Cincinnati",
        fields: [
          {
            id: "defenseReason",
            type: "single_choice",
            label: "Primary reason for disputing",
            options: [
              { id: "signage_unclear", label: "Signage unclear or missing" },
              { id: "meter_broken", label: "Meter broken / machine not working" },
              { id: "parked_legally", label: "Parked legally with valid permit" },
              { id: "emergency", label: "Emergency / medical situation" },
              { id: "wrong_info", label: "Incorrect plate/vehicle info on ticket" },
              { id: "other", label: "Other" },
            ],
            required: true,
            mapsTo: "circumstances.primaryReason",
          },
          {
            id: "situationContext",
            type: "text",
            label: "Please describe the situation in detail",
            required: true,
            mapsTo: "circumstances.details",
          },
        ],
      },
      {
        id: "step-2",
        order: 2,
        title: "Evidence",
        fields: [
          {
            id: "evidenceDescription",
            type: "text",
            label: "Describe any evidence you have",
            required: false,
            mapsTo: "evidence.description",
          },
          {
            id: "hasPriorOffenses",
            type: "boolean",
            label: "Is this your first parking offense?",
            required: true,
            mapsTo: "priorOffenses.isFirst",
          },
        ],
      },
    ],
  };
  db.questionnaires.set(cincinnatiParkingQuestionnaire.id, cincinnatiParkingQuestionnaire);

  const ohioStateParkingQuestionnaire: Questionnaire = {
    id: "questionnaire-oh-state-parking",
    templateId: ohioStateParkingTemplate.id,
    steps: [
      {
        id: "step-1",
        order: 1,
        title: "What were the circumstances?",
        description: "Tell us what happened when you received the parking ticket",
        fields: [
          {
            id: "defenseReason",
            type: "single_choice",
            label: "Primary reason for disputing",
            options: [
              { id: "signage_unclear", label: "Signage unclear or missing" },
              { id: "meter_broken", label: "Meter broken / machine not working" },
              { id: "parked_legally", label: "Parked legally with valid permit" },
              { id: "emergency", label: "Emergency / medical situation" },
              { id: "wrong_info", label: "Incorrect plate/vehicle info on ticket" },
              { id: "time_expired", label: "Time had not expired when ticket was issued" },
              { id: "other", label: "Other" },
            ],
            required: true,
            mapsTo: "circumstances.primaryReason",
          },
          {
            id: "situationContext",
            type: "text",
            label: "Please describe the situation in detail",
            required: true,
            mapsTo: "circumstances.details",
          },
        ],
      },
      {
        id: "step-2",
        order: 2,
        title: "Evidence and History",
        fields: [
          {
            id: "evidenceDescription",
            type: "text",
            label: "Describe any evidence you have (photos, receipts, witnesses, etc.)",
            required: false,
            mapsTo: "evidence.description",
          },
          {
            id: "hasPriorOffenses",
            type: "boolean",
            label: "Is this your first parking offense in Ohio?",
            required: true,
            mapsTo: "priorOffenses.isFirst",
          },
        ],
      },
    ],
  };
  db.questionnaires.set(ohioStateParkingQuestionnaire.id, ohioStateParkingQuestionnaire);

  const ohioStateTrafficQuestionnaire: Questionnaire = {
    id: "questionnaire-oh-state-traffic",
    templateId: ohioStateTrafficTemplate.id,
    steps: [
      {
        id: "step-1",
        order: 1,
        title: "What were the circumstances?",
        description: "Tell us what happened when you received the traffic citation",
        fields: [
          {
            id: "defenseReason",
            type: "single_choice",
            label: "Primary reason for disputing",
            options: [
              { id: "speed_incorrect", label: "Speed reading was incorrect" },
              { id: "signage_unclear", label: "Speed limit sign unclear or missing" },
              { id: "emergency", label: "Emergency situation (medical, avoiding accident)" },
              { id: "wrong_vehicle", label: "Wrong vehicle identified" },
              { id: "equipment_failure", label: "Vehicle equipment failure" },
              { id: "other", label: "Other" },
            ],
            required: true,
            mapsTo: "circumstances.primaryReason",
          },
          {
            id: "situationContext",
            type: "text",
            label: "Please describe the situation in detail",
            required: true,
            mapsTo: "circumstances.details",
          },
        ],
      },
      {
        id: "step-2",
        order: 2,
        title: "Evidence and History",
        fields: [
          {
            id: "evidenceDescription",
            type: "text",
            label: "Describe any evidence you have (dashcam, photos, witnesses, etc.)",
            required: false,
            mapsTo: "evidence.description",
          },
          {
            id: "hasPriorOffenses",
            type: "boolean",
            label: "Is this your first traffic offense in Ohio?",
            required: true,
            mapsTo: "priorOffenses.isFirst",
          },
        ],
      },
      {
        id: "step-3",
        order: 3,
        title: "Additional Information",
        fields: [
          {
            id: "preferredOutcome",
            type: "single_choice",
            label: "What outcome are you seeking?",
            options: [
              { id: "dismissal", label: "Full dismissal of the citation" },
              { id: "reduction", label: "Reduction of fine and/or points" },
              { id: "traffic_school", label: "Traffic school in lieu of points" },
              { id: "payment_plan", label: "Payment plan if fine is upheld" },
            ],
            required: false,
            mapsTo: "preferredOutcome",
          },
        ],
      },
    ],
  };
  db.questionnaires.set(ohioStateTrafficQuestionnaire.id, ohioStateTrafficQuestionnaire);
}

// Initialize database
seedDatabase();

