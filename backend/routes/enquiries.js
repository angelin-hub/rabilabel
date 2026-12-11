const express = require("express");
const mongoose = require("mongoose");
const { connectDB } = require("../config/db");
const Enquiry = require("../models/Enquiry");
const { requireAdmin } = require("../middleware/auth");

const router = express.Router();

router.get("/", requireAdmin, async (_req, res) => {
  try {
    await connectDB();
    const enquiries = await Enquiry.find().sort({ createdAt: -1 }).lean();
    return res.json({ enquiries });
  } catch (err) {
    return res.status(500).json({ error: String(err) });
  }
});

router.post("/", async (req, res) => {
  try {
    await connectDB();
    const { name, phone, message } = req.body || {};
    if (!name || !message) {
      return res.status(400).json({ error: "name and message required" });
    }
    const enquiry = await Enquiry.create({
      name,
      phone: phone || "",
      message,
    });
    return res.status(201).json({ enquiry: enquiry.toObject() });
  } catch (err) {
    return res.status(500).json({ error: String(err) });
  }
});

router.put("/:id", requireAdmin, async (req, res) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({ error: "Invalid ID" });
    }
    await connectDB();
    const enquiry = await Enquiry.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
    });
    if (!enquiry) return res.status(404).json({ error: "Enquiry not found" });
    return res.json({ enquiry: enquiry.toObject() });
  } catch (err) {
    return res.status(500).json({ error: String(err) });
  }
});

router.delete("/:id", requireAdmin, async (req, res) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({ error: "Invalid ID" });
    }
    await connectDB();
    const deleted = await Enquiry.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ error: "Enquiry not found" });
    return res.json({ success: true });
  } catch (err) {
    return res.status(500).json({ error: String(err) });
  }
});

module.exports = router;
