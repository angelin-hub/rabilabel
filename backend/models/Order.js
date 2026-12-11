const mongoose = require("mongoose");

const OrderItemSchema = new mongoose.Schema({
  productId: { type: String, required: true },
  productName: { type: String, default: "" },
  size: { type: String, default: "" },
  color: { type: String, default: "" },
  quantity: { type: Number, default: 1 },
  price: { type: Number, required: true },
});

const OrderSchema = new mongoose.Schema(
  {
    customerName: { type: String, default: "" },
    phone: { type: String, default: "" },
    address: { type: String, default: "" },
    notes: { type: String, default: "" },
    status: {
      type: String,
      enum: ["pending", "confirmed", "shipped", "delivered", "cancelled"],
      default: "pending",
    },
    channel: {
      type: String,
      enum: ["whatsapp", "instagram", "website"],
      default: "whatsapp",
    },
    items: { type: [OrderItemSchema], default: [] },
  },
  { timestamps: true }
);

module.exports = mongoose.models.Order || mongoose.model("Order", OrderSchema);
