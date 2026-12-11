const express = require("express");
const mongoose = require("mongoose");
const { connectDB } = require("../config/db");
const Review = require("../models/Review");
const {
  getTokenFromRequest,
  verifyToken,
  requireAdmin,
} = require("../middleware/auth");

const router = express.Router();

router.get("/", async (req, res) => {
  try {
    await connectDB();
    const productId = req.query.productId;
    const all = req.query.all === "true";

    if (all) {
      const token = getTokenFromRequest(req);
      if (!token) return res.status(401).json({ error: "Unauthorized" });
      try {
        const decoded = verifyToken(token);
        if (!decoded || decoded.role !== "admin") {
          return res.status(401).json({ error: "Unauthorized" });
        }
      } catch {
        return res.status(401).json({ error: "Unauthorized" });
      }
      const reviews = await Review.find().sort({ createdAt: -1 }).lean();
      return res.json({ reviews });
    }

    if (!productId) {
      const reviews = await Review.find({ approved: true })
        .sort({ createdAt: -1 })
        .limit(6)
        .lean();
      return res.json({ reviews });
    }

    const reviews = await Review.find({ productId, approved: true })
      .sort({ createdAt: -1 })
      .lean();
    return res.json({ reviews });
  } catch (err) {
    console.error("Reviews GET error:", err);
    return res.status(500).json({ reviews: [], error: String(err) });
  }
});

router.post("/", async (req, res) => {
  try {
    await connectDB();
    const { productId, customerName, rating, comment } = req.body || {};

    if (!productId || !customerName || !rating || !comment) {
      return res.status(400).json({ error: "All fields are required" });
    }
    const numRating = Number(rating);
    if (!Number.isFinite(numRating) || numRating < 1 || numRating > 5) {
      return res.status(400).json({ error: "Rating must be 1–5" });
    }

    const review = await Review.create({
      productId,
      customerName: String(customerName).trim(),
      rating: numRating,
      comment: String(comment).trim(),
      approved: false,
    });

    return res.status(201).json({
      success: true,
      message: "Review submitted! It will appear after approval ♡",
      review: review.toObject(),
    });
  } catch (err) {
    console.error("Reviews POST error:", err);
    return res.status(500).json({ error: String(err) });
  }
});

router.put("/:id", requireAdmin, async (req, res) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({ error: "Invalid ID" });
    }
    await connectDB();
    const {
      _id: _ignoredId,
      __v: _ignoredV,
      createdAt: _ignoredCreatedAt,
      updatedAt: _ignoredUpdatedAt,
      ...body
    } = req.body || {};

    const review = await Review.findByIdAndUpdate(req.params.id, body, {
      new: true,
    });
    if (!review) return res.status(404).json({ error: "Review not found" });
    return res.json({ review: review.toObject() });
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
    const deleted = await Review.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ error: "Review not found" });
    return res.json({ success: true });
  } catch (err) {
    return res.status(500).json({ error: String(err) });
  }
});

module.exports = router;
