import express from "express";
import { db } from "../db/mockDb";
import { optionalAuth } from "../middleware/auth";

const router = express.Router();

// Search regions
router.get("/", optionalAuth, (req, res) => {
  const query = (req.query.query as string)?.toLowerCase() || "";

  const regions = Array.from(db.regions.values()).filter((region) => {
    const searchText = `${region.name} ${region.city} ${region.state} ${region.country}`.toLowerCase();
    return searchText.includes(query);
  });

  res.json(regions);
});

// Get specific region
router.get("/:regionId", optionalAuth, (req, res) => {
  const { regionId } = req.params;
  const region = db.regions.get(regionId);

  if (!region) {
    return res.status(404).json({ error: "Region not found" });
  }

  res.json(region);
});

// Get templates for a region
router.get("/:regionId/templates", optionalAuth, (req, res) => {
  const { regionId } = req.params;
  const ticketType = req.query.ticketType as string;

  const templates = Array.from(db.templates.values()).filter((template) => {
    return (
      template.regionId === regionId &&
      (!ticketType || template.ticketType === ticketType) &&
      template.active
    );
  });

  res.json(templates);
});

export { router as regionRoutes };

