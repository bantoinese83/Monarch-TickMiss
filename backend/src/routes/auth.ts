import express from "express";
import jwt from "jsonwebtoken";
import { v4 as uuidv4 } from "uuid";
import { db } from "../db/mockDb";
import { authenticateToken, AuthRequest } from "../middleware/auth";

const router = express.Router();
const JWT_SECRET = process.env.JWT_SECRET || "dev-secret-change-in-production";

// Anonymous authentication
router.post("/anonymous", (req, res) => {
  const userId = uuidv4();
  const token = jwt.sign({ userId }, JWT_SECRET, { expiresIn: "30d" });

  const user = {
    id: userId,
    createdAt: new Date().toISOString(),
    subscriptionStatus: "none" as const,
  };

  db.users.set(userId, user);

  res.json({
    userId,
    token,
  });
});

// Register with email/phone
router.post("/register", (req, res) => {
  const { email, phone } = req.body;

  if (!email && !phone) {
    return res.status(400).json({ error: "Email or phone required" });
  }

  const userId = uuidv4();
  const token = jwt.sign({ userId }, JWT_SECRET, { expiresIn: "30d" });

  const user = {
    id: userId,
    email,
    phone,
    createdAt: new Date().toISOString(),
    subscriptionStatus: "none" as const,
  };

  db.users.set(userId, user);

  res.json(user);
});

// Get current user
router.get("/me", authenticateToken, (req: AuthRequest, res) => {
  const userId = req.userId!;
  const user = db.users.get(userId);

  if (!user) {
    return res.status(404).json({ error: "User not found" });
  }

  res.json(user);
});

export { router as authRoutes };

