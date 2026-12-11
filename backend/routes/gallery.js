const express = require("express");
const mongoose = require("mongoose");
const { connectDB } = require("../config/db");
const GalleryPhoto = require("../models/GalleryPhoto");
const { uploadImage, deleteResource } = require("../config/cloudinary");
const { requireAdmin } = require("../middleware/auth");

const router = express.Router();

router.get("/", async (req, res) => {
  try {
    await connectDB();
    const rawLimit = parseInt(req.query.limit || "100", 10);
    const limit = Number.isFinite(rawLimit) && rawLimit > 0 ? rawLimit : 100;
    const photos = await GalleryPhoto.find({ published: true })
      .sort({ order: 1, createdAt: -1 })
      .limit(limit)
      .lean();
    return res.json({ photos });
  } catch (err) {
    console.error("Gallery GET error:", err);
    return res.json({ photos: [] });
  }
});

router.post("/", requireAdmin, async (req, res) => {
  try {
    await connectDB();
    const { dataUrl, alt, caption, order } = req.body || {};
    if (!dataUrl) return res.status(400).json({ error: "dataUrl required" });

    const { url, publicId } = await uploadImage(dataUrl, "rabis-label/gallery");
    const photo = await GalleryPhoto.create({
      url,
      publicId,
      alt: alt || "",
      caption: caption || "",
      order: order ?? 0,
    });
    return res.status(201).json({ photo: photo.toObject() });
  } catch (err) {
    console.error("Gallery POST error:", err);
    return res.status(500).json({ error: String(err) });
  }
});

router.delete("/", requireAdmin, async (req, res) => {
  try {
    await connectDB();
    const { id } = req.body || {};
    if (!id || !mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ error: "Invalid photo ID" });
    }
    const photo = await GalleryPhoto.findById(id);
    if (!photo) return res.status(404).json({ error: "Not found" });
    if (photo.publicId) {
      await deleteResource(photo.publicId, "image").catch(console.error);
    }
    await GalleryPhoto.findByIdAndDelete(id);
    return res.json({ success: true });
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
    const photo = await GalleryPhoto.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
    });
    if (!photo) return res.status(404).json({ error: "Photo not found" });
    return res.json({ photo: photo.toObject() });
  } catch (err) {
    return res.status(500).json({ error: String(err) });
  }
});

module.exports = router;
