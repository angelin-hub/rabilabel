import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "@/context/AuthContext";
import { cn } from "@/lib/utils";
import {
  FiGrid,
  FiPackage,
  FiImage,
  FiVideo,
  FiShoppingCart,
  FiMessageSquare,
  FiSettings,
  FiLogOut,
  FiMenu,
  FiX,
  FiExternalLink,
  FiStar,
  FiBell,
} from "react-icons/fi";

const navItems = [
  { href: "/admin", label: "Dashboard", icon: FiGrid },
  { href: "/admin/products", label: "Products", icon: FiPackage },
  { href: "/admin/gallery", label: "Photos", icon: FiImage },
  { href: "/admin/videos", label: "Videos", icon: FiVideo },
  { href: "/admin/orders", label: "Orders", icon: FiShoppingCart },
  { href: "/admin/enquiries", label: "Enquiries", icon: FiMessageSquare },
  { href: "/admin/reviews", label: "Reviews", icon: FiStar },
  { href: "/admin/notifications", label: "Notifications", icon: FiBell },
  { href: "/admin/brand", label: "Brand Settings", icon: FiSettings },
];

export default function AdminSidebar() {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const { logout } = useAuth();
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleSignOut = async () => {
    await logout();
    navigate("/admin/login", { replace: true });
  };

  const SidebarContent = () => (
    <div className="flex flex-col h-full">
      <div className="p-5 border-b border-blush-100">
        <p className="font-display text-lg font-bold text-blush-500">
          RABI&apos;S LABEL
        </p>
        <p className="text-xs text-gray-400 mt-0.5">Admin Dashboard</p>
      </div>

      <nav className="flex-1 p-3 flex flex-col gap-1 overflow-y-auto">
        {navItems.map((item) => {
          const Icon = item.icon;
          const active =
            item.href === "/admin"
              ? pathname === "/admin"
              : pathname.startsWith(item.href);
          return (
            <Link
              key={item.href}
              to={item.href}
              onClick={() => setMobileOpen(false)}
              className={cn(
                "flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200",
                active
                  ? "bg-blush-50 text-blush-600 shadow-sm"
                  : "text-gray-600 hover:bg-gray-100 hover:text-gray-800"
              )}
            >
              <Icon size={18} />
              {item.label}
            </Link>
          );
        })}
      </nav>

      <div className="p-3 border-t border-gray-100 flex flex-col gap-1">
        <a
          href="/"
          target="_blank"
          rel="noreferrer"
          className="flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium text-gray-500 hover:bg-gray-100 transition-all"
        >
          <FiExternalLink size={16} />
          View Website
        </a>
        <button
          onClick={handleSignOut}
          className="flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium text-red-400 hover:bg-red-50 hover:text-red-500 transition-all w-full text-left"
        >
          <FiLogOut size={16} />
          Sign Out
        </button>
      </div>
    </div>
  );

  return (
    <>
      <div className="hidden md:flex fixed left-0 top-0 h-screen w-64 bg-white border-r border-gray-100 shadow-sm z-30 flex-col">
        <SidebarContent />
      </div>

      <button
        onClick={() => setMobileOpen(true)}
        className="md:hidden fixed top-4 left-4 z-40 p-2.5 bg-white rounded-xl shadow-card border border-blush-100 text-gray-600"
      >
        <FiMenu size={20} />
      </button>

      {mobileOpen && (
        <div className="md:hidden fixed inset-0 z-50 flex">
          <div
            className="absolute inset-0 bg-black/40"
            onClick={() => setMobileOpen(false)}
          />
          <div className="relative w-64 bg-white h-full shadow-xl flex flex-col">
            <button
              onClick={() => setMobileOpen(false)}
              className="absolute top-4 right-4 p-2 rounded-full text-gray-500 hover:bg-gray-100"
            >
              <FiX size={20} />
            </button>
            <SidebarContent />
          </div>
        </div>
      )}
    </>
  );
}
