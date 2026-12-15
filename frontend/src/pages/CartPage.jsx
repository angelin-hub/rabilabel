import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import PublicLayout from "@/components/layout/PublicLayout";
import { useCart } from "@/context/CartContext";
import { formatPrice } from "@/lib/utils";
import { FiShoppingBag, FiTrash2, FiPlus, FiMinus, FiArrowLeft, FiCheck } from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";
import toast from "react-hot-toast";

const WHATSAPP_NUMBER = "919566409117";

function buildCartWhatsAppUrl(form, items, totalPrice) {
  const itemLines = items.map((i) => {
    let line = `• *${i.productName}*`;
    if (i.code) line += ` (${i.code})`;
    if (i.size) line += ` | Size: ${i.size}`;
    if (i.color) line += ` | Colour: ${i.color}`;
    line += ` | Qty: ${i.quantity} | ₹${i.price * i.quantity}`;
    return line;
  });

  const lines = [
    `Hi! I'd like to place an order from RABI'S LABEL 🛍️`,
    ``,
    `*Order Details:*`,
    ...itemLines,
    ``,
    `*Total: ₹${totalPrice}*`,
    ``,
    `*My Details:*`,
    `Name: ${form.customerName}`,
    `Phone: ${form.phone}`,
    `Address: ${form.address}`,
    form.notes ? `Notes: ${form.notes}` : null,
    ``,
    `Please confirm my order. Thank you! ✨`,
  ].filter((l) => l !== null);

  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join("\n"))}`;
}

export default function CartPage() {
  const { items, removeItem, updateQty, clearCart, totalItems, totalPrice } = useCart();
  const navigate = useNavigate();

  const [form, setForm] = useState({ customerName: "", phone: "", address: "", notes: "" });
  const [placing, setPlacing] = useState(false);
  const [placed, setPlaced] = useState(false);

  const updateForm = (k, v) => setForm((p) => ({ ...p, [k]: v }));

  const handlePlaceOrder = async () => {
    if (!form.customerName.trim()) { toast.error("Please enter your name"); return; }
    if (!form.phone.trim()) { toast.error("Please enter your phone number"); return; }
    if (!form.address.trim()) { toast.error("Please enter your delivery address"); return; }
    if (items.length === 0) { toast.error("Your cart is empty"); return; }

    setPlacing(true);
    try {
      // Save order to database
      const payload = {
        customerName: form.customerName.trim(),
        phone: form.phone.trim(),
        address: form.address.trim(),
        notes: form.notes.trim(),
        channel: "website",
        items: items.map((i) => ({
          productId: i.productId,
          productName: i.productName,
          size: i.size,
          color: i.color,
          quantity: i.quantity,
          price: i.price,
        })),
      };

      await fetch("/api/orders/public", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      // Build WhatsApp URL with full cart details
      const waUrl = buildCartWhatsAppUrl(form, items, totalPrice);

      // Clear cart and show success
      clearCart();
      setPlaced(true);

      // Show success toast
      toast.success("Order saved! Redirecting to WhatsApp… 🚀", { duration: 3000 });

      // Open WhatsApp after short delay so user sees the success screen
      setTimeout(() => {
        window.open(waUrl, "_blank");
      }, 1500);

    } catch (err) {
      toast.error("Something went wrong. Please try again.");
    } finally {
      setPlacing(false);
    }
  };

  if (placed) {
    return (
      <PublicLayout>
        <div className="max-w-lg mx-auto px-4 py-20 text-center flex flex-col items-center gap-6">
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center animate-bounce">
            <FiCheck size={40} className="text-green-500" />
          </div>
          <div>
            <h1 className="font-display text-3xl font-bold text-charcoal mb-2">Enquiry Sent! 🎉</h1>
            <p className="text-gray-500 text-base">
              Hi <strong>{form.customerName}</strong>! Your order enquiry has been received.
            </p>
          </div>
          <div className="bg-green-50 border border-green-200 rounded-2xl p-5 text-sm text-left w-full flex flex-col gap-2">
            <p className="font-semibold text-green-700">✅ We will contact you shortly!</p>
            <p className="text-green-600">📱 Check WhatsApp — we've sent your order details there.</p>
            <p className="text-green-600">📞 We'll confirm your order on <strong>{form.phone}</strong></p>
          </div>
          <p className="text-xs text-gray-400">
            WhatsApp didn't open automatically?{" "}
          </p>
          <Link to="/shop" className="btn-primary gap-2">
            <FiShoppingBag size={16} />
            Continue Shopping
          </Link>
        </div>
      </PublicLayout>
    );
  }

  if (items.length === 0) {
    return (
      <PublicLayout>
        <div className="max-w-lg mx-auto px-4 py-24 text-center flex flex-col items-center gap-6">
          <div className="text-6xl">🛒</div>
          <h1 className="font-display text-2xl font-bold text-charcoal">Your cart is empty</h1>
          <p className="text-gray-400">Add some products to get started!</p>
          <Link to="/shop" className="btn-primary gap-2">
            <FiShoppingBag size={16} />
            Browse Products
          </Link>
        </div>
      </PublicLayout>
    );
  }

  return (
    <PublicLayout>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8 md:py-12">
        <button onClick={() => navigate(-1)} className="flex items-center gap-2 text-sm text-gray-500 hover:text-blush-500 mb-6 transition-colors group">
          <FiArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
          Back
        </button>

        <h1 className="font-display text-3xl font-bold text-charcoal mb-8">
          Your Cart 🛒 <span className="text-lg text-gray-400 font-normal">({totalItems} item{totalItems !== 1 ? "s" : ""})</span>
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart items */}
          <div className="lg:col-span-2 flex flex-col gap-3">
            {items.map((item) => (
              <div key={`${item.productId}-${item.size}-${item.color}`} className="bg-white rounded-2xl border border-gray-100 p-4 flex gap-4 shadow-sm">
                <div className="w-20 h-20 rounded-xl overflow-hidden bg-blush-50 flex-shrink-0">
                  {item.imageUrl ? (
                    <img src={item.imageUrl} alt={item.productName} className="w-full h-full object-contain" />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-blush-200">
                      <FiShoppingBag size={24} />
                    </div>
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-charcoal text-sm leading-snug">{item.productName}</p>
                  {item.code && <p className="text-[10px] font-mono text-gray-400 mt-0.5">{item.code}</p>}
                  <div className="flex gap-2 mt-1 flex-wrap">
                    {item.size && <span className="text-xs bg-blush-50 text-blush-500 px-2 py-0.5 rounded-full">{item.size}</span>}
                    {item.color && <span className="text-xs bg-blush-50 text-blush-500 px-2 py-0.5 rounded-full">{item.color}</span>}
                  </div>
                  <p className="font-bold text-blush-500 mt-1">{formatPrice(item.price * item.quantity)}</p>
                </div>
                <div className="flex flex-col items-end justify-between flex-shrink-0">
                  <button onClick={() => removeItem(item.productId, item.size, item.color)} className="text-red-400 hover:text-red-600 transition-colors">
                    <FiTrash2 size={15} />
                  </button>
                  <div className="flex items-center gap-1 mt-2">
                    <button onClick={() => updateQty(item.productId, item.size, item.color, item.quantity - 1)} className="w-7 h-7 rounded-lg bg-gray-100 hover:bg-gray-200 flex items-center justify-center transition-all">
                      <FiMinus size={12} />
                    </button>
                    <span className="w-7 text-center text-sm font-semibold">{item.quantity}</span>
                    <button onClick={() => updateQty(item.productId, item.size, item.color, item.quantity + 1)} className="w-7 h-7 rounded-lg bg-gray-100 hover:bg-gray-200 flex items-center justify-center transition-all">
                      <FiPlus size={12} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Summary + Checkout */}
          <div className="flex flex-col gap-4">
            <div className="bg-white rounded-2xl border border-gray-100 p-5 shadow-sm">
              <h2 className="font-semibold text-charcoal mb-4">Order Summary</h2>
              <div className="flex justify-between text-sm text-gray-500 mb-2">
                <span>{totalItems} item{totalItems !== 1 ? "s" : ""}</span>
                <span>{formatPrice(totalPrice)}</span>
              </div>
              <div className="flex justify-between text-sm text-gray-500 mb-3">
                <span>Delivery</span>
                <span className="text-blush-400">Contact for charges</span>
              </div>
              <div className="border-t border-gray-100 pt-3 flex justify-between font-bold text-charcoal">
                <span>Total</span>
                <span className="text-blush-500 text-lg">{formatPrice(totalPrice)}</span>
              </div>
            </div>

            <div className="bg-white rounded-2xl border border-gray-100 p-5 shadow-sm flex flex-col gap-4">
              <h2 className="font-semibold text-charcoal">Your Details</h2>
              <div>
                <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1 block">Your Name *</label>
                <input type="text" value={form.customerName} onChange={(e) => updateForm("customerName", e.target.value)} className="w-full px-3 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:border-blush-300 focus:ring-2 focus:ring-blush-100 text-sm" placeholder="Full name" />
              </div>
              <div>
                <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1 block">Phone Number *</label>
                <input type="tel" value={form.phone} onChange={(e) => updateForm("phone", e.target.value)} className="w-full px-3 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:border-blush-300 focus:ring-2 focus:ring-blush-100 text-sm" placeholder="+91 XXXXX XXXXX" />
              </div>
              <div>
                <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1 block">Delivery Address *</label>
                <textarea value={form.address} onChange={(e) => updateForm("address", e.target.value)} rows={3} className="w-full px-3 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:border-blush-300 focus:ring-2 focus:ring-blush-100 text-sm resize-none" placeholder="House no, Street, City, State, PIN" />
              </div>
              <div>
                <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1 block">Notes (optional)</label>
                <input type="text" value={form.notes} onChange={(e) => updateForm("notes", e.target.value)} className="w-full px-3 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:border-blush-300 focus:ring-2 focus:ring-blush-100 text-sm" placeholder="Any special instructions" />
              </div>

              <button
                onClick={handlePlaceOrder}
                disabled={placing}
                className="w-full py-3.5 rounded-2xl bg-green-500 text-white font-bold text-sm hover:bg-green-600 active:scale-[0.98] transition-all shadow-lg disabled:opacity-70 flex items-center justify-center gap-2"
              >
                <FaWhatsapp size={18} />
                {placing ? "Sending…" : `Order via WhatsApp · ${formatPrice(totalPrice)}`}
              </button>

              <p className="text-xs text-gray-400 text-center">
                Your order details will be sent to WhatsApp. We'll confirm delivery charges shortly.
              </p>
            </div>
          </div>
        </div>
      </div>
    </PublicLayout>
  );
}
