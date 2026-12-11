const mongoose = require("mongoose");

const ProductImageSchema = new mongoose.Schema({
  url: { type: String, required: true },
  publicId: { type: String },
  alt: { type: String, default: "" },
  order: { type: Number, default: 0 },
});

const ProductSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    code: { type: String, unique: true, sparse: true },
    description: { type: String, default: "" },
    price: { type: Number, required: true, min: 0 },
    category: { type: String, default: "Crop Tops" },
    sizes: { type: [String], default: [] },
    colors: { type: [String], default: [] },
    inStock: { type: Boolean, default: true },
    featured: { type: Boolean, default: false },
    published: { type: Boolean, default: false },
    images: { type: [ProductImageSchema], default: [] },
  },
  { timestamps: true }
);

// Auto-generate a readable product code after first save
ProductSchema.post("save", async function (doc) {
  if (!doc.code) {
    const suffix = String(doc._id).slice(-4).toUpperCase();
    doc.code = `RL-${suffix}`;
    await doc.constructor.updateOne({ _id: doc._id }, { code: doc.code });
  }
});

module.exports =
  mongoose.models.Product || mongoose.model("Product", ProductSchema);
