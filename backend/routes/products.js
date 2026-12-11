const express = require("express");
const mongoose = require("mongoose");
const { connectDB } = require("../config/db");
const Product = require("../models/Product");
const { uploadImage, deleteResource } = require("../config/cloudinary");
const { requireAdmin } = require("../middleware/auth");

const router = express.Router();

function escapeRegex(value) {
  return String(value).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

router.get("/", async (req, res) => {
  try {
    await connectDB();
    const featured = req.query.featured === "true";
    const rawLimit = parseInt(req.query.limit || "100", 10);
    const limit = Number.isFinite(rawLimit) && rawLimit > 0 ? rawLimit : 100;
    const sort = String(req.query.sort || "newest");
    const search = String(req.query.search || "");
    const category = String(req.query.category || "");
    const size = String(req.query.size || "");
    const rawMin = parseFloat(req.query.minPrice || "0");
    const rawMax = parseFloat(req.query.maxPrice || "99999");
    const minPrice = Number.isFinite(rawMin) ? rawMin : 0;
    const maxPrice = Number.isFinite(rawMax) ? rawMax : 99999;

    const query = { published: true };
    if (featured) query.featured = true;
    if (search) {
      query.$or = [
        { name: { $regex: escapeRegex(search), $options: "i" } },
        { code: { $regex: escapeRegex(search), $options: "i" } },
      ];
    }
    if (category && category !== "All") {
      query.category = { $regex: escapeRegex(category), $options: "i" };
    }
    if (size) query.sizes = size;
    query.price = { $gte: minPrice, $lte: maxPrice };

    const sortOrder =
      sort === "price_asc"
        ? { price: 1 }
        : sort === "price_desc"
        ? { price: -1 }
        : { createdAt: -1 };

    const products = await Product.find(query)
      .sort(sortOrder)
      .limit(limit)
      .lean();

    return res.json({ products });
  } catch (err) {
    console.error("Products GET error:", err);
    return res.json({ products: [], error: String(err) });
  }
});

router.post("/", requireAdmin, async (req, res) => {
  try {
    await connectDB();
    const doc = await Product.create(req.body);
    return res.status(201).json({ product: doc.toObject() });
  } catch (err) {
    return res.status(500).json({ error: String(err) });
  }
});

router.get("/:id", async (req, res) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(404).json({ error: "Product not found" });
    }
    await connectDB();
    const doc = await Product.findById(req.params.id);
    if (!doc) return res.status(404).json({ error: "Product not found" });
    return res.json({ product: doc.toObject() });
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
    const {
      _id: _ignoredId,
      __v: _ignoredV,
      createdAt: _ignoredCreatedAt,
      updatedAt: _ignoredUpdatedAt,
      ...body
    } = req.body || {};

    const doc = await Product.findByIdAndUpdate(req.params.id, body, {
      new: true,
    });
    if (!doc) return res.status(404).json({ error: "Product not found" });
    return res.json({ product: doc.toObject() });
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
    const deleted = await Product.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ error: "Product not found" });
    return res.json({ success: true });
  } catch (err) {
    return res.status(500).json({ error: String(err) });
  }
});

router.post("/:id/images", requireAdmin, async (req, res) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({ error: "Invalid product ID" });
    }
    await connectDB();
    const { dataUrl, alt, order } = req.body || {};
    if (!dataUrl) return res.status(400).json({ error: "dataUrl required" });

    const { url, publicId } = await uploadImage(dataUrl, "rabis-label/products");
    const product = await Product.findByIdAndUpdate(
      req.params.id,
      {
        $push: {
          images: { url, publicId, alt: alt || "", order: order ?? 0 },
        },
      },
      { new: true }
    );

    if (!product) return res.status(404).json({ error: "Product not found" });
    const newImage = product.images[product.images.length - 1];
    return res.status(201).json({ image: newImage });
  } catch (err) {
    console.error("Image upload error:", err);
    return res.status(500).json({ error: String(err) });
  }
});

router.delete("/:id/images", requireAdmin, async (req, res) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({ error: "Invalid product ID" });
    }
    await connectDB();
    const { imageId, publicId } = req.body || {};
    if (!imageId || !mongoose.Types.ObjectId.isValid(imageId)) {
      return res.status(400).json({ error: "Invalid image ID" });
    }

    if (publicId) {
      await deleteResource(publicId, "image").catch(console.error);
    }

    await Product.findByIdAndUpdate(req.params.id, {
      $pull: { images: { _id: new mongoose.Types.ObjectId(imageId) } },
    });

    return res.json({ success: true });
  } catch (err) {
    console.error("Image delete error:", err);
    return res.status(500).json({ error: String(err) });
  }
});

module.exports = router;
