import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  FiPackage,
  FiShoppingCart,
  FiMessageSquare,
  FiArrowRight,
  FiTrendingUp,
} from "react-icons/fi";

export default function AdminDashboardClient() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/stats", { credentials: "include" })
      .then(async (r) => {
        const data = await r.json();
        if (!r.ok) throw new Error(data.error || "Failed to load stats");
        return data;
      })
      .then(setStats)
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const statCards = [
    {
      label: "Total Products",
      value: stats?.totalProducts ?? "–",
      sub: `${stats?.activeProducts ?? 0} active`,
      icon: FiPackage,
      color: "bg-blush-50 text-blush-500",
      href: "/admin/products",
    },
    {
      label: "Total Orders",
      value: stats?.totalOrders ?? "–",
      sub: "Manage orders",
      icon: FiShoppingCart,
      color: "bg-green-50 text-green-500",
      href: "/admin/orders",
    },
    {
      label: "Enquiries",
      value: stats?.totalEnquiries ?? "–",
      sub: stats?.unreadEnquiries
        ? `${stats.unreadEnquiries} unread`
        : "All read",
      icon: FiMessageSquare,
      color: "bg-purple-50 text-purple-500",
      href: "/admin/enquiries",
    },
  ];

  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="font-display text-3xl font-bold text-charcoal">
          Dashboard
        </h1>
        <p className="text-gray-400 text-sm mt-1">
          Welcome back! Here&apos;s what&apos;s happening with RABI&apos;S
          LABEL.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {statCards.map((card) => {
          const Icon = card.icon;
          return (
            <Link
              key={card.label}
              to={card.href}
              className="admin-card hover:shadow-card-hover transition-all duration-300 group flex items-center gap-4"
            >
              <div
                className={`w-14 h-14 rounded-2xl flex items-center justify-center flex-shrink-0 ${card.color}`}
              >
                <Icon size={24} />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-xs text-gray-400 font-medium">{card.label}</p>
                <p className="text-2xl font-bold text-charcoal">
                  {loading ? (
                    <span className="inline-block w-10 h-6 bg-gray-100 rounded animate-pulse" />
                  ) : (
                    card.value
                  )}
                </p>
                <p className="text-xs text-gray-400">{card.sub}</p>
              </div>
              <FiArrowRight
                className="text-gray-300 group-hover:text-blush-400 transition-colors flex-shrink-0"
                size={16}
              />
            </Link>
          );
        })}
      </div>

      <div className="admin-card">
        <h2 className="font-semibold text-charcoal mb-4 flex items-center gap-2">
          <FiTrendingUp size={18} className="text-blush-400" />
          Quick Actions
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
          {[
            { label: "Add Product", href: "/admin/products/new", emoji: "➕" },
            { label: "Upload Photos", href: "/admin/gallery", emoji: "📸" },
            { label: "Add Video", href: "/admin/videos", emoji: "🎬" },
            { label: "Brand Settings", href: "/admin/brand", emoji: "⚙️" },
            { label: "View Orders", href: "/admin/orders", emoji: "📦" },
            { label: "Read Enquiries", href: "/admin/enquiries", emoji: "💬" },
            { label: "Reviews", href: "/admin/reviews", emoji: "⭐" },
            { label: "View Website", href: "/", emoji: "🌐" },
          ].map((action) => (
            <Link
              key={action.label}
              to={action.href}
              target={action.href === "/" ? "_blank" : undefined}
              className="flex flex-col items-center gap-2 p-4 rounded-2xl bg-gray-50 hover:bg-blush-50 hover:border-blush-200 border border-transparent transition-all text-center group"
            >
              <span className="text-2xl">{action.emoji}</span>
              <span className="text-xs font-semibold text-gray-600 group-hover:text-blush-600">
                {action.label}
              </span>
            </Link>
          ))}
        </div>
      </div>

      <div className="bg-blush-50 rounded-2xl p-5 border border-blush-100 flex gap-4 items-start">
        <span className="text-2xl flex-shrink-0">💡</span>
        <div>
          <p className="font-semibold text-blush-700 text-sm">Getting Started</p>
          <p className="text-sm text-blush-600 mt-1">
            Start by uploading your products in the <strong>Products</strong>{" "}
            section. Then upload photos in <strong>Gallery</strong>, and
            configure your brand logo and info in{" "}
            <strong>Brand Settings</strong>. Products will only appear on the
            website once you mark them as <strong>Published</strong>.
          </p>
        </div>
      </div>
    </div>
  );
}
