const express = require("express");
const bcrypt = require("bcryptjs");
const mongoose = require("mongoose");
const { connectDB } = require("../config/db");
const Admin = require("../models/Admin");
const BrandSettings = require("../models/BrandSettings");
const Product = require("../models/Product");
const Order = require("../models/Order");
const Enquiry = require("../models/Enquiry");
const { requireAdmin } = require("../middleware/auth");

const router = express.Router();

router.get("/health", (_req, res) => {
  return res.json({
    success: true,
    service: "rabis-label-backend",
    stack: "MERN (Express + MongoDB)",
    timestamp: new Date().toISOString(),
  });
});

router.get("/setup", async (_req, res) => {
  try {
    await connectDB();

    const existing = await Admin.findOne({ email: "admin@rabislabel.com" });
    if (existing) {
      return res.json({
        status: "already_exists",
        message: "Admin already exists. Login with the credentials below.",
        email: "admin@rabislabel.com",
        password: "RabiAdmin@2024",
        loginUrl: "/admin/login",
      });
    }

    const hashed = await bcrypt.hash("RabiAdmin@2024", 12);
    await Admin.create({
      email: "admin@rabislabel.com",
      password: hashed,
      name: "Rabi's Label Admin",
    });

    const brandExists = await BrandSettings.findOne();
    if (!brandExists) await BrandSettings.create({});

    return res.json({
      status: "success",
      message: "✅ Setup complete! Admin account created.",
      email: "admin@rabislabel.com",
      password: "RabiAdmin@2024",
      loginUrl: "/admin/login",
    });
  } catch (error) {
    return res
      .status(500)
      .json({ status: "error", message: String(error) });
  }
});

router.get("/stats", requireAdmin, async (_req, res) => {
  try {
    await connectDB();
    const [
      totalProducts,
      activeProducts,
      totalOrders,
      totalEnquiries,
      unreadEnquiries,
    ] = await Promise.all([
      Product.countDocuments(),
      Product.countDocuments({ published: true }),
      Order.countDocuments(),
      Enquiry.countDocuments(),
      Enquiry.countDocuments({ read: false }),
    ]);

    return res.json({
      totalProducts,
      activeProducts,
      totalOrders,
      totalEnquiries,
      unreadEnquiries,
    });
  } catch (err) {
    return res.status(500).json({ error: String(err) });
  }
});

router.get("/debug", async (_req, res) => {
  const results = {};
  const uri = process.env.MONGODB_URI;
  results.mongoUriExists = Boolean(uri);
  results.mongoUriPreview = uri
    ? uri.replace(/:([^@]+)@/, ":****@")
    : "NOT SET";

  try {
    results.mongooseVersion = mongoose.version;
    if (mongoose.connection.readyState !== 0) {
      results.existingState = mongoose.connection.readyState;
    }

    await connectDB();

    results.connectionState = mongoose.connection.readyState;
    results.connectionStatus = "✅ Connected successfully";
    results.dbName = mongoose.connection.db?.databaseName;

    const productCount = await Product.countDocuments();
    const adminCount = await Admin.countDocuments();

    results.productCount = productCount;
    results.adminCount = adminCount;
    results.dataStatus =
      productCount + adminCount === 0
        ? "⚠️ Database is EMPTY — no data found"
        : `✅ Found ${productCount} products, ${adminCount} admins`;
  } catch (err) {
    results.connectionStatus = "❌ Connection FAILED";
    results.error = String(err);
    results.errorType = err instanceof Error ? err.constructor.name : "Unknown";

    const msg = String(err);
    if (msg.includes("SSL") || msg.includes("ssl")) {
      results.fix = "SSL error — MongoDB Atlas IP not whitelisted OR wrong password";
    } else if (msg.includes("Authentication") || msg.includes("auth")) {
      results.fix = "Wrong username or password in MONGODB_URI";
    } else if (msg.includes("ENOTFOUND") || msg.includes("network")) {
      results.fix = "Network error — check internet connection";
    } else if (msg.includes("timed out")) {
      results.fix = "Connection timed out — IP not whitelisted in MongoDB Atlas";
    }
  }

  res.set("Cache-Control", "no-store");
  return res.json(results);
});

router.get("/debug/publish-all", async (_req, res) => {
  try {
    await connectDB();
    const result = await Product.updateMany({}, { $set: { published: true } });
    const products = await Product.find().lean();

    return res.json({
      status: "✅ All products published!",
      updated: result.modifiedCount,
      products: products.map((p) => ({
        _id: p._id,
        name: p.name,
        price: p.price,
        published: p.published,
        imageCount: (p.images || []).length,
      })),
    });
  } catch (err) {
    return res.status(500).json({ error: String(err) });
  }
});

module.exports = router;
