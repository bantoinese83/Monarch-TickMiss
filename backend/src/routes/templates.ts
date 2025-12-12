import express from "express";
import { db } from "../db/mockDb";
import { optionalAuth } from "../middleware/auth";
import { Template } from "../types";

const router = express.Router();

// Get questionnaire for a template
router.get("/:templateId/questionnaire", optionalAuth, (req, res) => {
  const { templateId } = req.params;

  const questionnaire = Array.from(db.questionnaires.values()).find(
    (q) => q.templateId === templateId
  );

  if (!questionnaire) {
    return res.status(404).json({ error: "Questionnaire not found" });
  }

  res.json(questionnaire);
});

// Get submission rules for a template
router.get("/:templateId/submission-rules", optionalAuth, (req, res) => {
  const { templateId } = req.params;

  // Get template to determine region
  const template = db.templates.get(templateId);
  if (!template) {
    return res.status(404).json({ error: "Template not found" });
  }

  const region = db.regions.get(template.regionId);
  const isColumbus = templateId.includes("columbus");
  const isCleveland = templateId.includes("cleveland");
  const isCincinnati = templateId.includes("cincinnati");
  const isStatewide = templateId.includes("state");

  // Ohio-specific submission rules
  const rules: any[] = [];

  if (isColumbus) {
    rules.push({
      id: `rule-${templateId}-mail`,
      templateId,
      channel: "mail" as const,
      name: "Columbus Parking Violations Bureau",
      addressText: "Columbus Parking Violations Bureau\n77 S. Front St., 1st Floor\nColumbus, OH 43215",
      deadlineRule: {
        daysFromIssue: 21,
      },
      requires: ["ticket_copy", "photos"],
      notes: "Send via certified mail for proof of delivery. Include a copy of your ticket and any supporting evidence.",
    });
    rules.push({
      id: `rule-${templateId}-online`,
      templateId,
      channel: "online_portal" as const,
      name: "Columbus Online Dispute Portal",
      portalUrl: "https://www.columbus.gov/parking/dispute",
      deadlineRule: {
        daysFromIssue: 21,
      },
      requires: ["ticket_copy"],
      notes: "Upload your dispute letter and ticket copy through the online portal.",
    });
  } else if (isCleveland) {
    rules.push({
      id: `rule-${templateId}-mail`,
      templateId,
      channel: "mail" as const,
      name: "Cleveland Parking Violations Bureau",
      addressText: "Cleveland Parking Violations Bureau\n601 Lakeside Ave., Room 123\nCleveland, OH 44114",
      deadlineRule: {
        daysFromIssue: 30,
      },
      requires: ["ticket_copy", "photos"],
      notes: "Send via certified mail. Include ticket copy and supporting documentation.",
    });
    rules.push({
      id: `rule-${templateId}-online`,
      templateId,
      channel: "online_portal" as const,
      name: "Cleveland Online Dispute",
      portalUrl: "https://www.clevelandohio.gov/parking/dispute",
      deadlineRule: {
        daysFromIssue: 30,
      },
      requires: ["ticket_copy"],
    });
  } else if (isCincinnati) {
    rules.push({
      id: `rule-${templateId}-mail`,
      templateId,
      channel: "mail" as const,
      name: "Cincinnati Parking Violations",
      addressText: "Cincinnati Parking Violations\n801 Plum St., Room 130\nCincinnati, OH 45202",
      deadlineRule: {
        daysFromIssue: 21,
      },
      requires: ["ticket_copy", "photos"],
      notes: "Send via certified mail with ticket copy and evidence.",
    });
    rules.push({
      id: `rule-${templateId}-online`,
      templateId,
      channel: "online_portal" as const,
      name: "Cincinnati Online Portal",
      portalUrl: "https://www.cincinnati-oh.gov/parking/dispute",
      deadlineRule: {
        daysFromIssue: 21,
      },
      requires: ["ticket_copy"],
    });
  } else if (isStatewide) {
    // Ohio Statewide rules
    if (template.ticketType === "traffic_minor") {
      rules.push({
        id: `rule-${templateId}-mail`,
        templateId,
        channel: "mail" as const,
        name: "Ohio Bureau of Motor Vehicles",
        addressText: "Ohio BMV - Traffic Violations\nP.O. Box 16520\nColumbus, OH 43216",
        deadlineRule: {
          daysFromIssue: 30,
        },
        requires: ["ticket_copy", "photos"],
        notes: "For state-issued traffic citations. Send via certified mail with ticket copy and supporting evidence.",
      });
      rules.push({
        id: `rule-${templateId}-online`,
        templateId,
        channel: "online_portal" as const,
        name: "Ohio BMV Online Portal",
        portalUrl: "https://www.bmv.ohio.gov/dispute",
        deadlineRule: {
          daysFromIssue: 30,
        },
        requires: ["ticket_copy"],
      });
    } else {
      rules.push({
        id: `rule-${templateId}-mail`,
        templateId,
        channel: "mail" as const,
        name: "Contact Issuing Municipality",
        addressText: "Contact the parking violations bureau of the city where the ticket was issued",
        deadlineRule: {
          daysFromIssue: 21,
        },
        requires: ["ticket_copy", "photos"],
        notes: "Check your ticket for the specific mailing address. Each Ohio city has its own parking violations bureau.",
      });
    }
  } else {
    // Default Ohio rules
    rules.push({
      id: `rule-${templateId}-mail`,
      templateId,
      channel: "mail" as const,
      name: "Parking Violations Bureau",
      addressText: "Contact the parking violations bureau listed on your ticket",
      deadlineRule: {
        daysFromIssue: 21,
      },
      requires: ["ticket_copy", "photos"],
      notes: "Send via certified mail. Include ticket copy and supporting evidence.",
    });
  }

  res.json(rules);
});

export { router as templateRoutes };

