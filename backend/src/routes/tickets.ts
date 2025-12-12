import express from "express";
import multer from "multer";
import { v4 as uuidv4 } from "uuid";
import { db } from "../db/mockDb";
import { authenticateToken, AuthRequest } from "../middleware/auth";
import { extractTicketInfo } from "../services/ocr";

const router = express.Router();

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 10 * 1024 * 1024 }, // 10MB
});

// Create ticket
router.post("/", authenticateToken, (req: AuthRequest, res) => {
  const userId = req.userId!;
  const { regionId, type, source, fields } = req.body;

  if (!regionId || !type) {
    return res.status(400).json({ error: "regionId and type are required" });
  }

  const ticket = {
    id: uuidv4(),
    userId,
    regionId,
    type,
    source: source || "manual",
    fields: fields || {},
    createdAt: new Date().toISOString(),
  };

  db.tickets.set(ticket.id, ticket);

  res.status(201).json(ticket);
});

// Get ticket
router.get("/:ticketId", authenticateToken, (req: AuthRequest, res) => {
  const userId = req.userId!;
  const { ticketId } = req.params;

  const ticket = db.tickets.get(ticketId);

  if (!ticket) {
    return res.status(404).json({ error: "Ticket not found" });
  }

  if (ticket.userId !== userId) {
    return res.status(403).json({ error: "Access denied" });
  }

  res.json(ticket);
});

// Update ticket
router.put("/:ticketId", authenticateToken, (req: AuthRequest, res) => {
  const userId = req.userId!;
  const { ticketId } = req.params;
  const { fields } = req.body;

  const ticket = db.tickets.get(ticketId);

  if (!ticket) {
    return res.status(404).json({ error: "Ticket not found" });
  }

  if (ticket.userId !== userId) {
    return res.status(403).json({ error: "Access denied" });
  }

  const updatedTicket = {
    ...ticket,
    fields: { ...ticket.fields, ...fields },
  };

  db.tickets.set(ticketId, updatedTicket);

  res.json(updatedTicket);
});

// Upload ticket for OCR
router.post(
  "/:ticketId/ocr",
  authenticateToken,
  upload.single("file"),
  async (req: AuthRequest, res) => {
    const userId = req.userId!;
    const { ticketId } = req.params;

    const ticket = db.tickets.get(ticketId);

    if (!ticket) {
      return res.status(404).json({ error: "Ticket not found" });
    }

    if (ticket.userId !== userId) {
      return res.status(403).json({ error: "Access denied" });
    }

    if (!req.file) {
      return res.status(400).json({ error: "No file uploaded" });
    }

    try {
      // Convert buffer to base64
      const base64Data = req.file.buffer.toString("base64");
      const mimeType = req.file.mimetype;

      // Extract ticket info using OCR service
      const ticketDetails = await extractTicketInfo(base64Data, mimeType);

      // Update ticket with extracted fields
      const updatedTicket = {
        ...ticket,
        fields: {
          ...ticket.fields,
          citationNumber: ticketDetails.citationNumber,
          violationDate: ticketDetails.violationDate,
          fineAmount: parseFloat(ticketDetails.fineAmount.replace(/[^0-9.]/g, "")) || undefined,
          violationCode: ticketDetails.violationCode,
          violationDescription: ticketDetails.violationDescription,
          locationText: ticketDetails.jurisdiction,
        },
        rawOcrText: JSON.stringify(ticketDetails),
      };

      db.tickets.set(ticketId, updatedTicket);

      res.json(updatedTicket);
    } catch (error: any) {
      console.error("OCR error:", error);
      res.status(500).json({ error: error.message || "OCR processing failed" });
    }
  }
);

export { router as ticketRoutes };

