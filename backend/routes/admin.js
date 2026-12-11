const express = require("express");
const { connectDB } = require("../config/db");
const Product = require("../models/Product");
const GalleryPhoto = require("../models/GalleryPhoto");
const Video = require("../models/Video");
const { requireAdmin } = require("../middleware/auth");

const router = express.Router();

router.use(requireAdmin);

router.get("/products", async (_req, res) => {
  try {
    await connectDB();
    const products = await Product.find().sort({ createdAt: -1 }).lean();
    return res.json({ products });
  } catch (err) {
    return res.status(500).json({ error: String(err) });
  }
});

router.put("/products", async (_req, res) => {
  try {
    await connectDB();
    await Product.updateMany({}, { published: true });
    return res.json({ success: true, message: "All products published" });
  } catch (err) {
    return res.status(500).json({ error: String(err) });
  }
});

router.get("/gallery", async (_req, res) => {
  try {
    await connectDB();
    const photos = await GalleryPhoto.find()
      .sort({ order: 1, createdAt: -1 })
      .lean();
    return res.json({ photos });
  } catch (err) {
    return res.status(500).json({ error: String(err) });
  }
});

router.get("/videos", async (_req, res) => {
  try {
    await connectDB();
    const videos = await Video.find().sort({ order: 1, createdAt: -1 }).lean();
    return res.json({ videos });
  } catch (err) {
    return res.status(500).json({ error: String(err) });
  }
});

module.exports = router;
