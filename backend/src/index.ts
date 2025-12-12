// Load environment variables FIRST before any other imports
import dotenv from "dotenv";
dotenv.config();

import express from "express";
import cors from "cors";
import { authRoutes } from "./routes/auth";
import { regionRoutes } from "./routes/regions";
import { ticketRoutes } from "./routes/tickets";
import { templateRoutes } from "./routes/templates";
import { letterDraftRoutes } from "./routes/letterDrafts";
import { paymentRoutes } from "./routes/payments";

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Health check
app.get("/health", (req, res) => {
  res.json({ status: "ok", timestamp: new Date().toISOString() });
});

// API Routes
app.use("/api/auth", authRoutes);
app.use("/api/regions", regionRoutes);
app.use("/api/tickets", ticketRoutes);
app.use("/api/templates", templateRoutes);
app.use("/api/letter-drafts", letterDraftRoutes);
app.use("/api/payments", paymentRoutes);

// Error handling middleware
app.use((err: any, req: express.Request, res: express.Response, next: express.NextFunction) => {
  console.error("Error:", err);
  res.status(err.status || 500).json({
    error: err.message || "Internal server error",
  });
});

app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
  console.log(`📝 API available at http://localhost:${PORT}/api`);
});

