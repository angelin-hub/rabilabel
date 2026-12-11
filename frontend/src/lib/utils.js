import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs) {
  return twMerge(clsx(inputs));
}

export function formatPrice(price) {
  return `₹${Number(price || 0).toFixed(0)}`;
}

export function parseJsonArray(value) {
  if (Array.isArray(value)) return value;
  try {
    const parsed = JSON.parse(value);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

// Derives a short readable product code from the MongoDB ObjectId
// e.g. "507f1f77bcf86cd799439011" → "RL-9011"
export function getProductCode(productId) {
  const id = String(productId || "");
  const suffix = id.slice(-4).toUpperCase();
  return `RL-${suffix}`;
}

// productCode: pass product.code (from DB) or fallback to getProductCode(id)
export function buildWhatsAppUrl(phone, productName, price, size, color, productId, productCode) {
  const code = productCode || (productId ? getProductCode(productId) : null);

  const lines = [
    `Hi! I'd like to order from RABI'S LABEL 🛍️`,
    ``,
    `Product: *${productName}*`,
    code ? `Product Code: *${code}*` : null,
    `Price: *${formatPrice(price)}*`,
    size ? `Size: *${size}*` : null,
    color ? `Colour: *${color}*` : null,
    ``,
    `Please confirm availability. Thank you! ✨`,
  ].filter((l) => l !== null);

  const message = encodeURIComponent(lines.join("\n"));
  const cleanPhone = String(phone || "").replace(/\D/g, "");
  return `https://wa.me/${cleanPhone}?text=${message}`;
}

export function buildInstagramDMUrl(username) {
  return `https://ig.me/m/${username}`;
}

export function buildEnquiryWhatsAppUrl(phone, message) {
  const cleanPhone = String(phone || "").replace(/\D/g, "");
  return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(message)}`;
}

export function truncate(text, length) {
  return text.length > length ? text.slice(0, length) + "…" : text;
}
