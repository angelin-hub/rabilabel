const mongoose = require("mongoose");

const VideoSchema = new mongoose.Schema(
  {
    title: { type: String, default: "" },
    description: { type: String, default: "" },
    type: { type: String, enum: ["instagram", "upload"], default: "instagram" },
    url: { type: String, required: true },
    publicId: { type: String },
    thumbnail: { type: String },
    published: { type: Boolean, default: true },
    order: { type: Number, default: 0 },
  },
  { timestamps: true }
);

module.exports = mongoose.models.Video || mongoose.model("Video", VideoSchema);
