const express = require("express");
const mongoose = require("mongoose");
const { connectDB } = require("../config/db");
const Order = require("../models/Order");
const { requireAdmin } = require("../middleware/auth");

const router = express.Router();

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
