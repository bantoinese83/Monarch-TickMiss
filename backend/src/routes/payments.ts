import express from "express";
import { v4 as uuidv4 } from "uuid";
import Stripe from "stripe";
import { db } from "../db/mockDb";
import { authenticateToken, AuthRequest } from "../middleware/auth";

const stripe = process.env.STRIPE_SECRET_KEY
  ? new Stripe(process.env.STRIPE_SECRET_KEY, {
      apiVersion: "2025-11-17.clover",
    })
  : null;

const router = express.Router();

// Create payment intent
router.post("/intent", authenticateToken, async (req: AuthRequest, res) => {
  const userId = req.userId!;
  const { letterDraftId, planType } = req.body;

  if (!letterDraftId || !planType) {
    return res.status(400).json({ error: "letterDraftId and planType are required" });
  }

  const draft = db.letterDrafts.get(letterDraftId);
  if (!draft || draft.userId !== userId) {
    return res.status(404).json({ error: "Letter draft not found" });
  }

  // Determine amount based on plan type
  const amount = planType === "one_time" ? 999 : 1999; // in cents
  const currency = "USD";

  const payment = {
    id: uuidv4(),
    userId,
    letterDraftId,
    amount,
    currency,
    status: "pending" as const,
    createdAt: new Date().toISOString(),
  };

  db.payments.set(payment.id, payment);

  try {
    if (stripe) {
      // Create Stripe Payment Intent
      const paymentIntent = await stripe.paymentIntents.create({
        amount,
        currency: currency.toLowerCase(),
        metadata: {
          paymentId: payment.id,
          userId,
          letterDraftId,
          planType,
        },
        automatic_payment_methods: {
          enabled: true,
        },
      });

      res.json({
        clientSecret: paymentIntent.client_secret,
        paymentId: payment.id,
      });
    } else {
      // Fallback for development without Stripe
      console.warn("Stripe not configured, using mock payment");
      const clientSecret = `mock_client_secret_${payment.id}`;
      res.json({
        clientSecret,
        paymentId: payment.id,
      });
    }
  } catch (error: any) {
    console.error("Stripe payment intent creation failed:", error);
    res.status(500).json({ error: "Failed to create payment intent" });
  }
});

// Get payment status
router.get("/:paymentId", authenticateToken, (req: AuthRequest, res) => {
  const userId = req.userId!;
  const { paymentId } = req.params;

  const payment = db.payments.get(paymentId);

  if (!payment) {
    return res.status(404).json({ error: "Payment not found" });
  }

  if (payment.userId !== userId) {
    return res.status(403).json({ error: "Access denied" });
  }

  res.json(payment);
});

// Webhook for payment confirmation
router.post("/webhook", express.raw({ type: "application/json" }), async (req, res) => {
  if (!stripe) {
    return res.status(400).json({ error: "Stripe not configured" });
  }

  const sig = req.headers["stripe-signature"] as string;
  const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET;

  let event;

  try {
    if (webhookSecret) {
      event = stripe.webhooks.constructEvent(req.body, sig, webhookSecret);
    } else {
      // For development, parse JSON directly
      event = JSON.parse(req.body.toString());
    }
  } catch (err: any) {
    console.error("Webhook signature verification failed:", err.message);
    return res.status(400).send(`Webhook Error: ${err.message}`);
  }

  // Handle the event
  if (event.type === "payment_intent.succeeded") {
    const paymentIntent = event.data.object as Stripe.PaymentIntent;
    const paymentId = paymentIntent.metadata?.paymentId;

    if (paymentId) {
      const payment = db.payments.get(paymentId);
      if (payment) {
        payment.status = "succeeded";
        db.payments.set(paymentId, payment);

        // Update draft status
        if (payment.letterDraftId) {
          const draft = db.letterDrafts.get(payment.letterDraftId);
          if (draft) {
            draft.status = "paid";
            db.letterDrafts.set(payment.letterDraftId, draft);
          }
        }
      }
    }
  }

  res.json({ received: true });
});

export { router as paymentRoutes };

