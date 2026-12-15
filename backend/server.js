const path = require("path");
const dotenv = require("dotenv");

// Load .env.local first (for local secrets), then fallback to .env
dotenv.config({ path: path.resolve(__dirname, ".env.local") });
dotenv.config({ path: path.resolve(__dirname, ".env") });

const express = require("express");
const cors = require("cors");
const cookieParser = require("cookie-parser");

const authRoutes = require("./routes/auth");
const productRoutes = require("./routes/products");
const adminRoutes = require("./routes/admin");
const galleryRoutes = require("./routes/gallery");
const videoRoutes = require("./routes/videos");
const orderRoutes = require("./routes/orders");
const enquiryRoutes = require("./routes/enquiries");
const reviewRoutes = require("./routes/reviews");
const brandRoutes = require("./routes/brand");
const systemRoutes = require("./routes/system");
const notificationRoutes = require("./routes/notifications");

const app = express();
const PORT = process.env.PORT || 4000;

app.use(
  cors({
    origin: process.env.FRONTEND_URL || "http://localhost:3000",
    credentials: true,
  })
);
app.use(cookieParser());
app.use(express.json({ limit: "20mb" }));
app.use(express.urlencoded({ extended: true, limit: "20mb" }));

app.get("/", (_req, res) => {
  res.json({
    name: "Rabi's Label API",
    status: "running",
    health: "/api/health",
    debug: "/api/debug",
  });
});

app.use("/api/auth", authRoutes);
app.use("/api/products", productRoutes);
app.use("/api/admin", adminRoutes);
app.use("/api/gallery", galleryRoutes);
app.use("/api/videos", videoRoutes);
app.use("/api/orders", orderRoutes);
app.use("/api/enquiries", enquiryRoutes);
app.use("/api/reviews", reviewRoutes);
app.use("/api/brand", brandRoutes);
app.use("/api/notifications", notificationRoutes);
app.use("/api", systemRoutes);

app.listen(PORT, () => {
  console.log(`🚀 Express backend running on http://localhost:${PORT}`);
});
