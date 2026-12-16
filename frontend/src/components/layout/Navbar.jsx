import { useState, useEffect, useRef } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { cn } from "@/lib/utils";
import { FiMenu, FiX, FiShoppingBag, FiInstagram, FiSearch, FiShoppingCart } from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";
import { useCart } from "@/context/CartContext";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/shop", label: "Shop" },
  { href: "/gallery", label: "Gallery" },
  { href: "/videos", label: "Videos" },
  { href: "/orders", label: "My Orders" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const searchRef = useRef(null);
  const { totalItems } = useCart();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (searchOpen && searchRef.current) {
      searchRef.current.focus();
    }
  }, [searchOpen]);

  const handleSearch = (e) => {
    e.preventDefault();
    const q = searchQuery.trim();
    if (!q) return;
    navigate(`/shop?search=${encodeURIComponent(q)}`);
    setSearchOpen(false);
    setSearchQuery("");
  };

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        scrolled
          ? "bg-white/95 backdrop-blur-md shadow-soft"
          : "bg-transparent"
      )}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          <Link to="/" className="flex items-center gap-2 group">
            <div className="flex flex-col leading-tight">
              <span className="font-display text-xl md:text-2xl font-bold text-blush-500 tracking-wide group-hover:text-blush-600 transition-colors">
                RABI&apos;S LABEL
              </span>
              <span className="text-xs text-blush-300 font-medium tracking-widest hidden sm:block">
                Shop • Slay • Repeat ✨
              </span>
            </div>
          </Link>

          {/* Desktop search bar (expands inline) */}
          <div className="hidden md:flex flex-1 max-w-sm mx-6">
            <form onSubmit={handleSearch} className="w-full relative">
              <FiSearch
                className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                size={16}
              />
              <input
                ref={searchRef}
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search products or code…"
                className="w-full pl-9 pr-4 py-2 rounded-full border border-gray-200 focus:outline-none focus:border-blush-300 focus:ring-2 focus:ring-blush-100 text-sm bg-white/80 backdrop-blur"
              />
            </form>
          </div>

          <nav className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                to={link.href}
                className={cn(
                  "px-4 py-2 rounded-full text-sm font-medium transition-all duration-200",
                  pathname === link.href
                    ? "bg-blush-100 text-blush-600"
                    : "text-charcoal hover:bg-blush-50 hover:text-blush-500"
                )}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="hidden md:flex items-center gap-3">
            <a
              href="https://www.instagram.com/rabi._.label/"
              target="_blank"
              rel="noreferrer"
              className="p-2 rounded-full text-blush-400 hover:text-blush-600 hover:bg-blush-50 transition-all"
              aria-label="Instagram"
            >
              <FiInstagram size={20} />
            </a>
            <a
              href="https://wa.me/919566409117"
              target="_blank"
              rel="noreferrer"
              className="p-2 rounded-full text-blush-400 hover:text-green-500 hover:bg-green-50 transition-all"
              aria-label="WhatsApp"
            >
              <FaWhatsapp size={20} />
            </a>
            {/* Cart icon */}
            <Link to="/cart" className="relative p-2 rounded-full text-blush-400 hover:text-blush-600 hover:bg-blush-50 transition-all" aria-label="Cart">
              <FiShoppingCart size={20} />
              {totalItems > 0 && (
                <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-blush-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center">
                  {totalItems > 9 ? "9+" : totalItems}
                </span>
              )}
            </Link>
            <Link to="/shop" className="btn-primary text-sm py-2 px-5">
              <FiShoppingBag size={16} />
              Shop Now
            </Link>
          </div>

          {/* Mobile: search icon + cart + hamburger */}
          <div className="md:hidden flex items-center gap-1">
            <Link to="/cart" className="relative p-2 rounded-full text-charcoal hover:bg-blush-50 transition-all" aria-label="Cart">
              <FiShoppingCart size={20} />
              {totalItems > 0 && (
                <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-blush-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center">
                  {totalItems > 9 ? "9+" : totalItems}
                </span>
              )}
            </Link>
            <button
              onClick={() => setSearchOpen(!searchOpen)}
              className="p-2 rounded-full text-charcoal hover:bg-blush-50 transition-all"
              aria-label="Search"
            >
              {searchOpen ? <FiX size={22} /> : <FiSearch size={22} />}
            </button>
            <button
              onClick={() => setOpen(!open)}
              className="p-2 rounded-full text-charcoal hover:bg-blush-50 transition-all"
              aria-label="Toggle menu"
            >
              {open ? <FiX size={24} /> : <FiMenu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile search bar */}
        <div
          className={cn(
            "md:hidden overflow-hidden transition-all duration-300",
            searchOpen ? "max-h-20 pb-3 opacity-100" : "max-h-0 opacity-0"
          )}
        >
          <form onSubmit={handleSearch} className="relative">
            <FiSearch
              className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
              size={16}
            />
            <input
              ref={searchOpen ? searchRef : null}
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search products or code (e.g. RL-3E2A)…"
              className="w-full pl-9 pr-4 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:border-blush-300 focus:ring-2 focus:ring-blush-100 text-sm bg-white"
            />
          </form>
        </div>
      </div>

      <div
        className={cn(
          "md:hidden overflow-hidden transition-all duration-300 bg-white border-t border-blush-100",
          open ? "max-h-screen opacity-100" : "max-h-0 opacity-0"
        )}
      >
        <nav className="px-4 py-4 flex flex-col gap-1">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              to={link.href}
              className={cn(
                "px-4 py-3 rounded-xl text-sm font-medium transition-all",
                pathname === link.href
                  ? "bg-blush-100 text-blush-600"
                  : "text-charcoal hover:bg-blush-50 hover:text-blush-500"
              )}
            >
              {link.label}
            </Link>
          ))}
          <div className="flex items-center gap-3 mt-4 pt-4 border-t border-blush-100">
            <a
              href="https://www.instagram.com/rabi._.label/"
              target="_blank"
              rel="noreferrer"
              className="btn-secondary flex-1 text-sm py-2.5"
            >
              <FiInstagram size={16} />
              Instagram
            </a>
            <a
              href="https://wa.me/919566409117"
              target="_blank"
              rel="noreferrer"
              className="btn-primary flex-1 text-sm py-2.5"
            >
              <FaWhatsapp size={16} />
              WhatsApp
            </a>
          </div>
        </nav>
      </div>
    </header>
  );
}
