import express from "express";
import { v4 as uuidv4 } from "uuid";
import { db } from "../db/mockDb";
import { authenticateToken, AuthRequest } from "../middleware/auth";
import { generateLetter } from "../services/letterGenerator";

const router = express.Router();

// Create letter draft
router.post("/", authenticateToken, (req: AuthRequest, res) => {
  const userId = req.userId!;
  const { ticketId, templateId } = req.body;

  if (!ticketId || !templateId) {
    return res.status(400).json({ error: "ticketId and templateId are required" });
  }

  const ticket = db.tickets.get(ticketId);
  if (!ticket || ticket.userId !== userId) {
    return res.status(404).json({ error: "Ticket not found" });
  }

  const draft = {
    id: uuidv4(),
    userId,
    ticketId,
    templateId,
    questionnaireAnswers: {},
    generatedText: "",
    generatedAt: "",
    status: "preview" as const,
  };

  db.letterDrafts.set(draft.id, draft);

  res.status(201).json(draft);
});

// Get letter draft
router.get("/:draftId", authenticateToken, (req: AuthRequest, res) => {
  const userId = req.userId!;
  const { draftId } = req.params;

  const draft = db.letterDrafts.get(draftId);

  if (!draft) {
    return res.status(404).json({ error: "Letter draft not found" });
  }

  if (draft.userId !== userId) {
    return res.status(403).json({ error: "Access denied" });
  }

  // Check if user has paid - if not, only show preview
  const payment = Array.from(db.payments.values()).find(
    (p) => p.letterDraftId === draftId && p.status === "succeeded"
  );

  if (!payment && draft.status === "preview") {
    // Return draft without full generated text if not paid
    const previewDraft = {
      ...draft,
      generatedText: draft.generatedText.substring(0, 200) + "...",
    };
    return res.json(previewDraft);
  }

  res.json(draft);
});

// Update letter draft answers
router.put("/:draftId/answers", authenticateToken, (req: AuthRequest, res) => {
  const userId = req.userId!;
  const { draftId } = req.params;
  const { answers } = req.body;

  const draft = db.letterDrafts.get(draftId);

  if (!draft) {
    return res.status(404).json({ error: "Letter draft not found" });
  }

  if (draft.userId !== userId) {
    return res.status(403).json({ error: "Access denied" });
  }

  const updatedDraft = {
    ...draft,
    questionnaireAnswers: { ...draft.questionnaireAnswers, ...answers },
  };

  db.letterDrafts.set(draftId, updatedDraft);

  res.json(updatedDraft);
});

// Generate letter
router.post("/:draftId/generate", authenticateToken, async (req: AuthRequest, res) => {
  const userId = req.userId!;
  const { draftId } = req.params;

  const draft = db.letterDrafts.get(draftId);

  if (!draft) {
    return res.status(404).json({ error: "Letter draft not found" });
  }

  if (draft.userId !== userId) {
    return res.status(403).json({ error: "Access denied" });
  }

  const ticket = db.tickets.get(draft.ticketId);
  const template = db.templates.get(draft.templateId);

  if (!ticket || !template) {
    return res.status(404).json({ error: "Ticket or template not found" });
  }

  try {
    // Ensure questionnaireAnswers is an object
    const answers = draft.questionnaireAnswers || {};
    
    // Log for debugging
    console.log("Generating letter with:", {
      ticketId: ticket.id,
      templateId: template.id,
      answersKeys: Object.keys(answers),
    });

    const result = await generateLetter(ticket, answers, template);

    const updatedDraft = {
      ...draft,
      generatedText: result.letter,
      instructions: result.instructions || [],
      generatedAt: new Date().toISOString(),
      status: "preview" as const,
    };

    db.letterDrafts.set(draftId, updatedDraft);

    res.json(updatedDraft);
  } catch (error: any) {
    console.error("Letter generation error:", error);
    console.error("Error stack:", error.stack);
    res.status(500).json({ 
      error: error.message || "Failed to generate letter",
      details: process.env.NODE_ENV === "development" ? error.stack : undefined,
    });
  }
});

// Export letter as PDF
router.post("/:draftId/export/pdf", authenticateToken, (req: AuthRequest, res) => {
  const userId = req.userId!;
  const { draftId } = req.params;

  const draft = db.letterDrafts.get(draftId);

  if (!draft) {
    return res.status(404).json({ error: "Letter draft not found" });
  }

  if (draft.userId !== userId) {
    return res.status(403).json({ error: "Access denied" });
  }

  // Check payment
  const payment = Array.from(db.payments.values()).find(
    (p) => p.letterDraftId === draftId && p.status === "succeeded"
  );

  if (!payment) {
    return res.status(402).json({ error: "Payment required" });
  }

  // In production, generate actual PDF here
  // For now, return a URL to the letter text
  const pdfUrl = `https://api.example.com/letters/${draftId}/download.pdf`;

  // Update draft status
  const updatedDraft = {
    ...draft,
    status: "downloaded" as const,
  };
  db.letterDrafts.set(draftId, updatedDraft);

  res.json({ url: pdfUrl });
});

// Email letter
router.post("/:draftId/email", authenticateToken, (req: AuthRequest, res) => {
  const userId = req.userId!;
  const { draftId } = req.params;
  const { email } = req.body;

  if (!email) {
    return res.status(400).json({ error: "Email is required" });
  }

  const draft = db.letterDrafts.get(draftId);

  if (!draft) {
    return res.status(404).json({ error: "Letter draft not found" });
  }

  if (draft.userId !== userId) {
    return res.status(403).json({ error: "Access denied" });
  }

  // In production, send email here
  // For now, just return success
  console.log(`Would send letter to ${email}`);

  res.json({ success: true, message: "Letter sent to email" });
});

export { router as letterDraftRoutes };

