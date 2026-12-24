import express from "express";
import jwt from "jsonwebtoken";
import Complaint from "../models/Complaint.js";

const router = express.Router();
const JWT_SECRET = "spm_lab_local_secret_key_2026";
const CATEGORIES = ["Classrooms", "Laboratories", "Furniture", "Electricity", "Internet"];

function verifyToken(req, res, next) {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({ message: "Authorization token missing." });
  }
  const token = authHeader.split(" ")[1];
  try {
    req.user = jwt.verify(token, JWT_SECRET);
    next();
  } catch {
    return res.status(401).json({ message: "Invalid or expired token." });
  }
}

function requireAdmin(req, res, next) {
  if (req.user.role !== "admin") {
    return res.status(403).json({ message: "Admin access required." });
  }
  next();
}

// Student submits a complaint
router.post("/", verifyToken, async (req, res) => {
  try {
    const { title, category, location, description } = req.body;
    if (
      !title ||
      !title.trim() ||
      !CATEGORIES.includes(category) ||
      !location ||
      !location.trim() ||
      !description ||
      description.trim().length < 5
    ) {
      return res.status(400).json({
        message: "Valid title, category, location, and description (min 5 chars) are required.",
      });
    }

    const complaint = await Complaint.create({
      studentId: req.user.id,
      studentName: req.user.name,
      title: title.trim(),
      category,
      location: location.trim(),
      description: description.trim(),
    });

    return res.status(201).json(complaint);
  } catch (err) {
    return res.status(500).json({ message: "Error creating complaint." });
  }
});

// Student views own complaints
router.get("/my", verifyToken, async (req, res) => {
  try {
    const items = await Complaint.find({ studentId: req.user.id }).sort({ createdAt: -1 });
    return res.json(items);
  } catch (err) {
    return res.status(500).json({ message: "Error fetching complaints." });
  }
});

// Admin views all complaints
router.get("/", verifyToken, requireAdmin, async (req, res) => {
  try {
    const items = await Complaint.find().sort({ createdAt: -1 });
    return res.json(items);
  } catch (err) {
    return res.status(500).json({ message: "Error fetching all complaints." });
  }
});

// Admin gets complaint summary
router.get("/summary", verifyToken, requireAdmin, async (req, res) => {
  try {
    const all = await Complaint.find();
    const byStatus = { Pending: 0, "In Progress": 0, Resolved: 0 };
    const byCategory = {};
    CATEGORIES.forEach((cat) => {
      byCategory[cat] = 0;
    });

    all.forEach((c) => {
      if (byStatus[c.status] !== undefined) byStatus[c.status] += 1;
      if (byCategory[c.category] !== undefined) byCategory[c.category] += 1;
    });

    return res.json({
      total: all.length,
      byStatus,
      byCategory,
    });
  } catch (err) {
    return res.status(500).json({ message: "Error generating summary." });
  }
});

// Admin updates complaint status and remarks
router.patch("/:id/status", verifyToken, requireAdmin, async (req, res) => {
  try {
    const { status, adminRemarks } = req.body;
    const allowedStatuses = ["Pending", "In Progress", "Resolved"];
    if (!allowedStatuses.includes(status)) {
      return res.status(400).json({ message: "Invalid status value." });
    }

    const updated = await Complaint.findByIdAndUpdate(
      req.params.id,
      { status, adminRemarks: (adminRemarks || "").trim() },
      { new: true }
    );

    if (!updated) {
      return res.status(404).json({ message: "Complaint not found." });
    }

    return res.json(updated);
  } catch (err) {
    return res.status(500).json({ message: "Error updating complaint." });
  }
});

export default router;