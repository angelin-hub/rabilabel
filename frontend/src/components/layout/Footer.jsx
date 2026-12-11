import { Link } from "react-router-dom";
import { FiInstagram, FiMapPin } from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-white border-t border-blush-100 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          <div className="flex flex-col gap-4">
            <h3 className="font-display text-2xl font-bold text-blush-500">
              RABI&apos;S LABEL
            </h3>
            <p className="text-sm text-gray-500 leading-relaxed">
              ♡ Cute crop topsss ♡<br />
              From ₹99 👊<br />
              Your wardrobe&apos;s new crush ;)<br />
              Shop • Slay • Repeat ✨
            </p>
            <div className="flex gap-3">
              <a
                href="https://www.instagram.com/rabi._.label/"
                target="_blank"
                rel="noreferrer"
                className="p-2.5 rounded-full bg-blush-50 text-blush-400 hover:bg-blush-100 hover:text-blush-600 transition-all"
                aria-label="Instagram"
              >
                <FiInstagram size={18} />
              </a>
              <a
                href="https://wa.me/919566409117"
                target="_blank"
                rel="noreferrer"
                className="p-2.5 rounded-full bg-green-50 text-green-500 hover:bg-green-100 hover:text-green-600 transition-all"
                aria-label="WhatsApp"
              >
                <FaWhatsapp size={18} />
              </a>
            </div>
          </div>

          <div className="flex flex-col gap-4">
            <h4 className="font-semibold text-charcoal text-sm tracking-widest uppercase">
              Quick Links
            </h4>
            <nav className="flex flex-col gap-2">
              {[
                { href: "/shop", label: "Shop" },
                { href: "/gallery", label: "Photo Gallery" },
                { href: "/videos", label: "Video Gallery" },
                { href: "/about", label: "About Us" },
                { href: "/contact", label: "Contact" },
              ].map((link) => (
                <Link
                  key={link.href}
                  to={link.href}
                  className="text-sm text-gray-500 hover:text-blush-500 transition-colors"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>

          <div className="flex flex-col gap-4">
            <h4 className="font-semibold text-charcoal text-sm tracking-widest uppercase">
              Order & Contact
            </h4>
            <div className="flex flex-col gap-3 text-sm text-gray-500">
              <a
                href="https://wa.me/919566409117"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 hover:text-green-600 transition-colors"
              >
                <FaWhatsapp className="text-green-500" size={16} />
                +91 95664 09117
              </a>
              <a
                href="https://www.instagram.com/rabi._.label/"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 hover:text-blush-500 transition-colors"
              >
                <FiInstagram className="text-blush-400" size={16} />
                @rabi._.label
              </a>
              <p className="flex items-center gap-2">
                <FiMapPin className="text-blush-400" size={16} />
                Delivery Across India 🇮🇳
              </p>
            </div>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-blush-100 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-gray-400">
          <p>© {new Date().getFullYear()} RABI&apos;S LABEL. All rights reserved.</p>
          <p>Made with ♡ for fashion lovers</p>
        </div>
      </div>
    </footer>
  );
}
