const express = require("express");
const bcrypt = require("bcryptjs");
const { connectDB } = require("../config/db");
const Admin = require("../models/Admin");
const {
  getTokenFromRequest,
  verifyToken,
  signAdminToken,
} = require("../middleware/auth");

const router = express.Router();

router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body || {};
    if (!email || !password) {
      return res.status(400).json({ error: "Email and password are required" });
    }

    await connectDB();
    const admin = await Admin.findOne({ email: String(email).toLowerCase() });
    if (!admin) {
      return res.status(401).json({ error: "Invalid email or password" });
    }

    const match = await bcrypt.compare(String(password), admin.password);
    if (!match) {
      return res.status(401).json({ error: "Invalid email or password" });
    }

    const token = signAdminToken(admin);
    const isProd = process.env.NODE_ENV === "production";

    res.cookie("token", token, {
      httpOnly: true,
      sameSite: "lax",
      secure: isProd,
      maxAge: 7 * 24 * 60 * 60 * 1000,
      path: "/",
    });

    return res.json({
      user: {
        id: String(admin._id),
        email: admin.email,
        name: admin.name,
        role: "admin",
      },
    });
  } catch (err) {
    console.error("Auth login error:", err);
    return res.status(500).json({ error: err.message || String(err) });
  }
});

router.post("/logout", (_req, res) => {
  res.clearCookie("token", { path: "/" });
  return res.json({ success: true });
});

router.get("/me", (req, res) => {
  const token = getTokenFromRequest(req);
  if (!token) {
    return res.json({ user: null });
  }
  try {
    const decoded = verifyToken(token);
    if (!decoded || decoded.role !== "admin") {
      return res.json({ user: null });
    }
    return res.json({
      user: {
        id: decoded.id,
        email: decoded.email,
        name: decoded.name,
        role: decoded.role,
      },
    });
  } catch {
    return res.json({ user: null });
  }
});

module.exports = router;
