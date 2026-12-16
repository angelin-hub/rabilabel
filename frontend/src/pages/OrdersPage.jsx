import { useState } from "react";
import PublicLayout from "@/components/layout/PublicLayout";
import { formatPrice } from "@/lib/utils";
import { FiSearch, FiPackage, FiCheck, FiTruck, FiX, FiClock, FiShoppingBag } from "react-icons/fi";

const STATUS_CONFIG = {
  pending: {
    label: "Order Received",
    icon: FiClock,
    color: "text-yellow-600",
    bg: "bg-yellow-50",
    border: "border-yellow-200",
    dot: "bg-yellow-400",
    description: "We've received your order and will confirm it shortly.",
  },
  confirmed: {
    label: "Confirmed",
    icon: FiCheck,
    color: "text-blue-600",
    bg: "bg-blue-50",
    border: "border-blue-200",
    dot: "bg-blue-400",
    description: "Your order has been confirmed and is being prepared.",
  },
  shipped: {
    label: "Shipped",
    icon: FiTruck,
    color: "text-purple-600",
    bg: "bg-purple-50",
    border: "border-purple-200",
    dot: "bg-purple-400",
    description: "Your order is on its way! Track via the shipping details shared on WhatsApp.",
  },
  delivered: {
    label: "Delivered ✅",
    icon: FiCheck,
    color: "text-green-600",
    bg: "bg-green-50",
    border: "border-green-200",
    dot: "bg-green-400",
    description: "Your order has been delivered. Enjoy your new outfit! 💕",
  },
  cancelled: {
    label: "Cancelled",
    icon: FiX,
    color: "text-red-500",
    bg: "bg-red-50",
    border: "border-red-200",
    dot: "bg-red-400",
    description: "This order was cancelled. Contact us on WhatsApp for help.",
  },
};

const STEPS = ["pending", "confirmed", "shipped", "delivered"];

function OrderCard({ order }) {
  const [expanded, setExpanded] = useState(false);
  const status = STATUS_CONFIG[order.status] || STATUS_CONFIG.pending;
  const StatusIcon = status.icon;
  const total = order.items.reduce((s, i) => s + i.price * i.quantity, 0);
  const currentStep = STEPS.indexOf(order.status);

  return (
    <div className={`bg-white rounded-2xl border ${status.border} shadow-sm overflow-hidden`}>
      {/* Header */}
      <div
        className={`${status.bg} px-5 py-4 flex items-center justify-between cursor-pointer`}
        onClick={() => setExpanded(!expanded)}
      >
        <div className="flex items-center gap-3">
          <div className={`w-9 h-9 rounded-full ${status.bg} border ${status.border} flex items-center justify-center`}>
            <StatusIcon size={16} className={status.color} />
          </div>
          <div>
            <p className={`font-bold text-sm ${status.color}`}>{status.label}</p>
            <p className="text-xs text-gray-500 mt-0.5">
              {new Date(order.createdAt).toLocaleDateString("en-IN", {
                day: "numeric", month: "short", year: "numeric",
              })}
            </p>
          </div>
        </div>
        <div className="text-right">
          <p className="font-bold text-blush-500">{formatPrice(total)}</p>
          <p className="text-xs text-gray-400">{order.items.length} item{order.items.length !== 1 ? "s" : ""}</p>
        </div>
      </div>

      {/* Progress bar — only for non-cancelled */}
      {order.status !== "cancelled" && (
        <div className="px-5 py-3 bg-white border-b border-gray-100">
          <div className="flex items-center justify-between gap-1">
            {STEPS.map((step, i) => {
              const done = i <= currentStep;
              const cfg = STATUS_CONFIG[step];
              return (
                <div key={step} className="flex-1 flex flex-col items-center gap-1">
                  <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all ${done ? `${cfg.dot} border-transparent` : "bg-gray-100 border-gray-200"}`}>
                    {done && <FiCheck size={12} className="text-white" />}
                  </div>
                  <p className={`text-[9px] text-center font-medium leading-tight ${done ? cfg.color : "text-gray-300"}`}>
                    {cfg.label.replace(" ✅", "")}
                  </p>
                  {i < STEPS.length - 1 && (
                    <div className={`absolute`} />
                  )}
                </div>
              );
            })}
          </div>
          {/* Connecting line */}
          <div className="relative mt-1">
            <div className="absolute top-0 left-[12px] right-[12px] h-0.5 bg-gray-200" />
            <div
              className="absolute top-0 left-[12px] h-0.5 bg-blush-400 transition-all duration-500"
              style={{ width: `${currentStep === -1 ? 0 : (currentStep / (STEPS.length - 1)) * 100}%` }}
            />
          </div>
        </div>
      )}

      {/* Status description */}
      <div className="px-5 py-3">
        <p className="text-xs text-gray-500">{status.description}</p>
      </div>

      {/* Expanded details */}
      {expanded && (
        <div className="px-5 pb-4 border-t border-gray-100 flex flex-col gap-3 pt-3">
          <div className="flex flex-col gap-2">
            {order.items.map((item, idx) => (
              <div key={idx} className="flex justify-between items-start text-sm bg-gray-50 rounded-xl p-3">
                <div>
                  <p className="font-semibold text-charcoal">{item.productName}</p>
                  <p className="text-xs text-gray-400 mt-0.5">
                    {item.size && `Size: ${item.size}`}
                    {item.size && item.color && " · "}
                    {item.color && `Colour: ${item.color}`}
                    {` · Qty: ${item.quantity}`}
                  </p>
                </div>
                <p className="font-semibold text-blush-500 flex-shrink-0 ml-2">{formatPrice(item.price * item.quantity)}</p>
              </div>
            ))}
          </div>
          {order.address && (
            <div className="text-xs text-gray-500 bg-gray-50 rounded-xl p-3">
              <p className="font-semibold text-gray-600 mb-0.5">📦 Delivery Address</p>
              <p>{order.address}</p>
            </div>
          )}
        </div>
      )}

      <button
        onClick={() => setExpanded(!expanded)}
        className="w-full py-2.5 text-xs text-gray-400 hover:text-blush-500 transition-colors border-t border-gray-100"
      >
        {expanded ? "Hide details ▲" : "View details ▼"}
      </button>
    </div>
  );
}

export default function OrdersPage() {
  const [phone, setPhone] = useState("");
  const [orders, setOrders] = useState(null);
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!phone.trim()) return;
    setLoading(true);
    setSearched(true);
    try {
      const r = await fetch(`/api/orders/track?phone=${encodeURIComponent(phone.trim())}`);
      const data = await r.json();
      setOrders(data.orders || []);
    } catch {
      setOrders([]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <PublicLayout>
      <div className="max-w-2xl mx-auto px-4 sm:px-6 py-10 md:py-16">
        <div className="text-center mb-8">
          <div className="text-5xl mb-3">📦</div>
          <h1 className="font-display text-3xl font-bold text-charcoal">Track Your Order</h1>
          <p className="text-gray-400 mt-2 text-sm">Enter your phone number to see all your orders</p>
        </div>

        {/* Search form */}
        <form onSubmit={handleSearch} className="flex gap-2 mb-8">
          <div className="relative flex-1">
            <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
            <input
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="Enter your phone number"
              className="w-full pl-11 pr-4 py-3.5 rounded-2xl border border-gray-200 focus:outline-none focus:border-blush-300 focus:ring-2 focus:ring-blush-100 text-sm"
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="px-6 py-3.5 rounded-2xl bg-blush-500 text-white font-bold text-sm hover:bg-blush-600 transition-all disabled:opacity-70 flex-shrink-0"
          >
            {loading ? "…" : "Track"}
          </button>
        </form>

        {/* Results */}
        {loading && (
          <div className="text-center py-12 text-gray-400">
            <div className="text-3xl mb-2">🔍</div>
            <p className="text-sm">Looking up your orders…</p>
          </div>
        )}

        {!loading && searched && orders !== null && (
          orders.length === 0 ? (
            <div className="text-center py-12">
              <div className="text-5xl mb-3">🤔</div>
              <p className="font-semibold text-charcoal">No orders found</p>
              <p className="text-sm text-gray-400 mt-1">
                No orders found for <strong>{phone}</strong>. Try the number you used while ordering.
              </p>
              <a
                href="https://wa.me/919566409117"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 mt-4 px-5 py-2.5 rounded-full bg-green-500 text-white text-sm font-semibold hover:bg-green-600 transition-all"
              >
                Contact us on WhatsApp
              </a>
            </div>
          ) : (
            <div className="flex flex-col gap-4">
              <p className="text-sm text-gray-500">{orders.length} order{orders.length !== 1 ? "s" : ""} found for <strong>{phone}</strong></p>
              {orders.map((order) => (
                <OrderCard key={order._id} order={order} />
              ))}
            </div>
          )
        )}

        {!searched && (
          <div className="bg-blush-50 rounded-2xl p-5 text-sm text-gray-500 flex flex-col gap-2">
            <p>📱 Use the same phone number you gave while placing the order</p>
            <p>🔄 Order status updates as we process and ship your order</p>
            <p>💬 For any help, WhatsApp us at <strong>+91 95664 09117</strong></p>
          </div>
        )}
      </div>
    </PublicLayout>
  );
}
