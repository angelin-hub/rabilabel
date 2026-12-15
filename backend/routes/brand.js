const express = require("express");
const { connectDB } = require("../config/db");
const BrandSettings = require("../models/BrandSettings");
const { uploadImage, deleteResource } = require("../config/cloudinary");
const { requireAdmin } = require("../middleware/auth");

const router = express.Router();

router.get("/", async (_req, res) => {
  try {
    await connectDB();
    let settings = await BrandSettings.findOne().lean();
    if (!settings) {
      const created = await BrandSettings.create({});
      settings = created.toObject();
    }
    return res.json({ settings });
  } catch (err) {
    console.error("Brand GET error:", err);
    return res.status(500).json({ error: String(err) });
  }
});

router.put("/", requireAdmin, async (req, res) => {
  try {
    await connectDB();
    const {
      logoDataUrl,
      _id: _ignoredId,
      __v: _ignoredV,
      createdAt: _ignoredCreatedAt,
      updatedAt: _ignoredUpdatedAt,
      ...rest
    } = req.body || {};

    const update = { ...rest };

    if (logoDataUrl) {
      const existing = await BrandSettings.findOne();
      if (existing?.logoPublicId) {
        await deleteResource(existing.logoPublicId, "image").catch(
          console.error
        );
      }
      const { url, publicId } = await uploadImage(
        logoDataUrl,
        "rabis-label/brand"
      );
      update.logoUrl = url;
      update.logoPublicId = publicId;
    }

    const settings = await BrandSettings.findOneAndUpdate(
      {},
      { $set: update },
      { new: true, upsert: true }
    );
    return res.json({ settings: settings.toObject() });
  } catch (err) {
    console.error("Brand PUT error:", err);
    return res.status(500).json({ error: String(err) });
  }
});

// Add a banner
router.post("/banners", requireAdmin, async (req, res) => {
  try {
    await connectDB();
    const { imageDataUrl, ...rest } = req.body || {};
    const banner = { ...rest };

    if (imageDataUrl) {
      const { url, publicId } = await uploadImage(imageDataUrl, "rabis-label/banners");
      banner.imageUrl = url;
      banner.imagePublicId = publicId;
    }

    let settings = await BrandSettings.findOne();
    if (!settings) {
      settings = await BrandSettings.create({ banners: [banner] });
    } else {
      if (!settings.banners) {
        await BrandSettings.updateOne({}, { $set: { banners: [] } });
      }
      await BrandSettings.updateOne({ _id: settings._id }, { $push: { banners: banner } });
      settings = await BrandSettings.findById(settings._id);
    }
    return res.json({ settings: settings.toObject() });
  } catch (err) {
    console.error("Banner POST error:", err);
    return res.status(500).json({ error: String(err) });
  }
});

// Update a banner
router.put("/banners/:bannerId", requireAdmin, async (req, res) => {
  try {
    await connectDB();
    const { bannerId } = req.params;
    const { imageDataUrl, ...rest } = req.body || {};
    const update = { ...rest, _id: bannerId };

    if (imageDataUrl) {
      // Delete old image if exists
      const existing = await BrandSettings.findOne({ "banners._id": bannerId });
      const oldBanner = existing?.banners?.find(b => String(b._id) === bannerId);
      if (oldBanner?.imagePublicId) {
        await deleteResource(oldBanner.imagePublicId, "image").catch(console.error);
      }
      const { url, publicId } = await uploadImage(imageDataUrl, "rabis-label/banners");
      update.imageUrl = url;
      update.imagePublicId = publicId;
    }

    const settings = await BrandSettings.findOneAndUpdate(
      { "banners._id": bannerId },
      { $set: { "banners.$": update } },
      { new: true }
    );
    return res.json({ settings: settings.toObject() });
  } catch (err) {
    return res.status(500).json({ error: String(err) });
  }
});

// Delete a banner
router.delete("/banners/:bannerId", requireAdmin, async (req, res) => {
  try {
    await connectDB();
    const { bannerId } = req.params;
    // Delete image from Cloudinary if exists
    const existing = await BrandSettings.findOne({ "banners._id": bannerId });
    const oldBanner = existing?.banners?.find(b => String(b._id) === bannerId);
    if (oldBanner?.imagePublicId) {
      await deleteResource(oldBanner.imagePublicId, "image").catch(console.error);
    }
    const settings = await BrandSettings.findOneAndUpdate(
      {},
      { $pull: { banners: { _id: bannerId } } },
      { new: true }
    );
    return res.json({ settings: settings.toObject() });
  } catch (err) {
    return res.status(500).json({ error: String(err) });
  }
});

module.exports = router;
