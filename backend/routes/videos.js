const express = require("express");
const mongoose = require("mongoose");
const { connectDB } = require("../config/db");
const Video = require("../models/Video");
const { uploadVideo, deleteResource } = require("../config/cloudinary");
const { requireAdmin } = require("../middleware/auth");

const router = express.Router();

router.get("/", async (req, res) => {
  try {
    await connectDB();
    const rawLimit = parseInt(req.query.limit || "100", 10);
    const limit = Number.isFinite(rawLimit) && rawLimit > 0 ? rawLimit : 100;
    const videos = await Video.find({ published: true })
      .sort({ order: 1, createdAt: -1 })
      .limit(limit)
      .lean();
    return res.json({ videos });
  } catch (err) {
    console.error("Videos GET error:", err);
    return res.json({ videos: [] });
  }
});

router.post("/", requireAdmin, async (req, res) => {
  try {
    await connectDB();
    const { type, url, dataUrl, title, description, order } = req.body || {};

    if (type === "instagram") {
      if (!url) return res.status(400).json({ error: "url required" });
      const video = await Video.create({
        type: "instagram",
        url,
        title: title || "",
        description: description || "",
        order: order ?? 0,
      });
      return res.status(201).json({ video: video.toObject() });
    }

    if (!dataUrl) return res.status(400).json({ error: "dataUrl required" });
    const { url: videoUrl, publicId } = await uploadVideo(dataUrl);
    const video = await Video.create({
      type: "upload",
      url: videoUrl,
      publicId,
      title: title || "",
      description: description || "",
      order: order ?? 0,
    });
    return res.status(201).json({ video: video.toObject() });
  } catch (err) {
    console.error("Videos POST error:", err);
    return res.status(500).json({ error: String(err) });
  }
});

router.put("/:id", requireAdmin, async (req, res) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({ error: "Invalid ID" });
    }
    await connectDB();
    const video = await Video.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
    });
    if (!video) return res.status(404).json({ error: "Video not found" });
    return res.json({ video: video.toObject() });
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
    const video = await Video.findById(req.params.id);
    if (!video) return res.status(404).json({ error: "Video not found" });
    if (video.publicId) {
      await deleteResource(video.publicId, "video").catch(console.error);
    }
    await Video.findByIdAndDelete(req.params.id);
    return res.json({ success: true });
  } catch (err) {
    return res.status(500).json({ error: String(err) });
  }
});

module.exports = router;
