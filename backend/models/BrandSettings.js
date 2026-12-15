const mongoose = require("mongoose");

const BannerSchema = new mongoose.Schema({
  title: { type: String, default: "" },
  subtitle: { type: String, default: "" },
  emoji: { type: String, default: "🎉" },
  buttonText: { type: String, default: "Shop Now" },
  buttonLink: { type: String, default: "/shop" },
  bgFrom: { type: String, default: "#fce7f3" },
  bgTo: { type: String, default: "#fdf2f8" },
  textColor: { type: String, default: "#be185d" },
  active: { type: Boolean, default: true },
  order: { type: Number, default: 0 },
});

const BrandSettingsSchema = new mongoose.Schema(
  {
    logoUrl: { type: String, default: null },
    logoPublicId: { type: String, default: null },
    tagline: { type: String, default: "Your wardrobe's new crush ;)" },
    description: {
      type: String,
      default:
        "♡ RABI'S LABEL ♡\nCute crop topsss ♡\nFrom ₹99 👊\nShop • Slay • Repeat ✨",
    },
    instagramUrl: {
      type: String,
      default: "https://www.instagram.com/rabi._.label/",
    },
    whatsappNumber: { type: String, default: "+919566409117" },
    aboutContent: {
      type: String,
      default:
        "RABI'S LABEL is an affordable Korean-inspired fashion brand for girls and women across India. Starting at just ₹99. Shop • Slay • Repeat ✨",
    },
    deliveryInfo: {
      type: String,
      default: "Delivery Available Across India 🇮🇳",
    },
    deliveryCharge: {
      type: String,
      default: "Contact us for delivery charges",
    },
    banners: { type: [BannerSchema], default: [] },
  },
  { timestamps: true }
);

module.exports =
  mongoose.models.BrandSettings ||
  mongoose.model("BrandSettings", BrandSettingsSchema);
