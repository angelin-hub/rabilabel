import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import LoadingSpinner from "@/components/ui/LoadingSpinner";
import { formatPrice } from "@/lib/utils";
import { FiShoppingCart, FiEdit2 } from "react-icons/fi";

function getOrderId(order) {
  return String(order._id || order.id || "");
}

const STATUS_OPTIONS = [
  "pending",
  "confirmed",
  "shipped",
  "delivered",
  "cancelled",
];

const STATUS_COLORS = {
  pending: "bg-yellow-100 text-yellow-700",
  confirmed: "bg-blue-100 text-blue-700",
  shipped: "bg-purple-100 text-purple-700",
  delivered: "bg-green-100 text-green-700",
  cancelled: "bg-red-100 text-red-700",
};

export default function AdminOrdersClient() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [expanded, setExpanded] = useState(null);

  useEffect(() => {
    fetch("/api/orders", { credentials: "include" })
      .then(async (r) => {
        const data = await r.json();
        if (!r.ok) throw new Error(data.error || "Failed to load");
        return data;
      })
      .then((data) => setOrders(data.orders || []))
      .catch(() => toast.error("Failed to load orders"))
      .finally(() => setLoading(false));
  }, []);

  const updateStatus = async (id, status) => {
    try {
      const r = await fetch(`/api/orders/${id}`, {
        method: "PUT",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status }),
      });
      if (!r.ok) throw new Error("Failed");
      setOrders((prev) =>
        prev.map((o) => (getOrderId(o) === id ? { ...o, status } : o))
      );
      toast.success("Status updated ✨");
    } catch {
      toast.error("Failed to update status");
    }
  };

  if (loading) return <LoadingSpinner />;

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="font-display text-3xl font-bold text-charcoal">
          Orders
        </h1>
        <p className="text-sm text-gray-400 mt-1">
          {orders.length} total orders
        </p>
      </div>

      {orders.length === 0 ? (
        <div className="admin-card flex flex-col items-center gap-4 py-16 text-center">
          <FiShoppingCart className="text-blush-200" size={48} />
          <p className="font-display italic text-gray-400 text-lg">
            No orders yet
          </p>
          <p className="text-sm text-gray-300">
            Orders from customers will appear here
          </p>
        </div>
      ) : (
        <div className="flex flex-col gap-3">
          {orders.map((order) => {
            const orderId = getOrderId(order);
            const total = order.items.reduce(
              (s, i) => s + i.price * i.quantity,
              0
            );
            const isOpen = expanded === orderId;
            return (
              <div key={orderId} className="admin-card overflow-hidden">
                <div
                  className="flex items-center gap-4 cursor-pointer"
                  onClick={() => setExpanded(isOpen ? null : orderId)}
                >
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <p className="font-semibold text-charcoal">
                        {order.customerName || "Anonymous"}
                      </p>
                      <span
                        className={`px-2.5 py-0.5 rounded-full text-xs font-semibold capitalize ${
                          STATUS_COLORS[order.status] ||
                          "bg-gray-100 text-gray-700"
                        }`}
                      >
                        {order.status}
                      </span>
                      <span className="px-2.5 py-0.5 rounded-full text-xs bg-blush-50 text-blush-500 font-medium capitalize">
                        via {order.channel}
                      </span>
                    </div>
                    <p className="text-xs text-gray-400 mt-0.5">
                      {new Date(order.createdAt).toLocaleDateString("en-IN", {
                        day: "numeric",
                        month: "short",
                        year: "numeric",
                        hour: "2-digit",
                        minute: "2-digit",
                      })}
                      {order.phone && <> · {order.phone}</>}
                    </p>
                  </div>
                  <div className="text-right flex-shrink-0">
                    <p className="font-bold text-blush-500">
                      {formatPrice(total)}
                    </p>
                    <p className="text-xs text-gray-400">
                      {order.items.length} item
                      {order.items.length !== 1 ? "s" : ""}
                    </p>
                  </div>
                </div>

                {isOpen && (
                  <div className="mt-4 pt-4 border-t border-gray-100 flex flex-col gap-4">
                    <div>
                      <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">
                        Items
                      </p>
                      <div className="flex flex-col gap-2">
                        {order.items.map((item, idx) => (
                          <div
                            key={item._id || item.id || idx}
                            className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl"
                          >
                            <div className="flex-1">
                              <p className="text-sm font-semibold text-charcoal">
                                {item.productName ||
                                  item.product?.name ||
                                  "Product"}
                              </p>
                              <p className="text-xs text-gray-400">
                                {item.size && `Size: ${item.size}`}
                                {item.size && item.color && " · "}
                                {item.color && `Colour: ${item.color}`}
                                {" · "}Qty: {item.quantity}
                              </p>
                            </div>
                            <p className="font-semibold text-blush-500 text-sm">
                              {formatPrice(item.price * item.quantity)}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>

                    {(order.address || order.notes) && (
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {order.address && (
                          <div>
                            <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1">
                              Address
                            </p>
                            <p className="text-sm text-gray-600 bg-gray-50 rounded-xl p-3">
                              {order.address}
                            </p>
                          </div>
                        )}
                        {order.notes && (
                          <div>
                            <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1">
                              Notes
                            </p>
                            <p className="text-sm text-gray-600 bg-gray-50 rounded-xl p-3">
                              {order.notes}
                            </p>
                          </div>
                        )}
                      </div>
                    )}

                    <div className="flex items-center gap-3">
                      <FiEdit2 size={14} className="text-gray-400" />
                      <select
                        value={order.status}
                        onChange={(e) => updateStatus(orderId, e.target.value)}
                        className="admin-input w-auto text-xs py-2"
                      >
                        {STATUS_OPTIONS.map((s) => (
                          <option key={s} value={s} className="capitalize">
                            {s.charAt(0).toUpperCase() + s.slice(1)}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
