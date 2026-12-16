const express = require("express");
const mongoose = require("mongoose");
const { connectDB } = require("../config/db");
const Order = require("../models/Order");
const { requireAdmin } = require("../middleware/auth");

const router = express.Router();

// ── PUBLIC: customers track their orders by phone number ──
router.get("/track", async (req, res) => {
  try {
    await connectDB();
    const { phone } = req.query;
    if (!phone) return res.status(400).json({ error: "Phone number is required" });

    // Clean phone — remove spaces, dashes, +91 prefix for flexible matching
    const clean = String(phone).replace(/[\s\-\(\)]/g, "");
    const last10 = clean.slice(-10);

    const orders = await Order.find({
      $or: [
        { phone: { $regex: last10, $options: "i" } },
        { phone: { $regex: clean, $options: "i" } },
      ],
    })
      .sort({ createdAt: -1 })
      .limit(20)
      .lean();

    return res.json({ orders });
  } catch (err) {
    return res.status(500).json({ error: String(err) });
  }
});
router.post("/public", async (req, res) => {
  try {
    await connectDB();
    const { customerName, phone, address, notes, items } = req.body || {};

    if (!items || !Array.isArray(items) || items.length === 0) {
      return res.status(400).json({ error: "Order must have at least one item" });
    }
    if (!phone) {
      return res.status(400).json({ error: "Phone number is required" });
    }

    const sanitizedItems = items.map((i) => ({
      productId: String(i.productId || ""),
      productName: String(i.productName || ""),
      size: String(i.size || ""),
      color: String(i.color || ""),
      quantity: Math.max(1, parseInt(i.quantity) || 1),
      price: Math.max(0, parseFloat(i.price) || 0),
    }));

    const order = await Order.create({
      customerName: String(customerName || ""),
      phone: String(phone || ""),
      address: String(address || ""),
      notes: String(notes || ""),
      channel: "website",
      status: "pending",
      items: sanitizedItems,
    });

    return res.status(201).json({ order: order.toObject() });
  } catch (err) {
    console.error("Public order error:", err);
    return res.status(500).json({ error: String(err) });
  }
});

// ── ADMIN routes below ──
router.use(requireAdmin);

router.get("/", async (_req, res) => {
  try {
    await connectDB();
    const orders = await Order.find().sort({ createdAt: -1 }).lean();
    return res.json({ orders });
  } catch (err) {
    return res.status(500).json({ error: String(err) });
  }
});

router.post("/", async (req, res) => {
  try {
    await connectDB();
    const order = await Order.create(req.body);
    return res.status(201).json({ order: order.toObject() });
  } catch (err) {
    return res.status(500).json({ error: String(err) });
  }
});

router.put("/:id", async (req, res) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({ error: "Invalid ID" });
    }
    await connectDB();
    const order = await Order.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
    });
    if (!order) return res.status(404).json({ error: "Order not found" });
    return res.json({ order: order.toObject() });
  } catch (err) {
    return res.status(500).json({ error: String(err) });
  }
});

router.delete("/:id", async (req, res) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({ error: "Invalid ID" });
    }
    await connectDB();
    const deleted = await Order.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ error: "Order not found" });
    return res.json({ success: true });
  } catch (err) {
    return res.status(500).json({ error: String(err) });
  }
});

module.exports = router;
