import { Link } from "react-router-dom";
import { FiShoppingBag, FiInstagram } from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";
import { motion } from "framer-motion";

export default function HeroSection() {
  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden bg-gradient-to-br from-blush-50 via-white to-rose-50">
      <div className="absolute top-20 left-10 w-72 h-72 bg-blush-100 rounded-full blur-3xl opacity-50 pointer-events-none" />
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-pink-100 rounded-full blur-3xl opacity-40 pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blush-50 rounded-full blur-3xl opacity-30 pointer-events-none" />

      <div className="absolute top-24 left-[8%] text-3xl animate-float opacity-60 select-none">
        🌸
      </div>
      <div
        className="absolute top-40 right-[12%] text-2xl animate-float opacity-50 select-none"
        style={{ animationDelay: "0.8s" }}
      >
        ✨
      </div>
      <div
        className="absolute bottom-32 left-[15%] text-2xl animate-float opacity-50 select-none"
        style={{ animationDelay: "1.5s" }}
      >
        🛍️
      </div>
      <div
        className="absolute bottom-24 right-[8%] text-3xl animate-float opacity-60 select-none"
        style={{ animationDelay: "0.4s" }}
      >
        ♡
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-4 text-center flex flex-col items-center gap-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="flex flex-col items-center gap-4"
        >
          <span className="text-sm font-semibold tracking-widest uppercase text-blush-400 bg-blush-50 px-4 py-1.5 rounded-full border border-blush-200">
            Korean-inspired Fashion ✨
          </span>
          <h1 className="font-display text-5xl sm:text-6xl md:text-7xl font-bold text-charcoal leading-tight">
            RABI&apos;S
            <span className="block text-blush-400 italic">LABEL</span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-500 font-display italic">
            Your wardrobe&apos;s new crush ;)
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.25, ease: "easeOut" }}
          className="max-w-md text-center"
        >
          <p className="text-gray-500 text-base leading-relaxed">
            Cute crop tops, baby tees &amp; trendy Korean-style women&apos;s
            fashion. Starting from just{" "}
            <span className="font-bold text-blush-500">₹99</span>. Delivered
            across India 🇮🇳
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.45, ease: "easeOut" }}
          className="flex flex-wrap gap-4 justify-center"
        >
          <Link to="/shop" className="btn-primary text-base px-8 py-3.5 shadow-card">
            <FiShoppingBag size={18} />
            Shop Now
          </Link>
          <a
            href="https://wa.me/919566409117"
            target="_blank"
            rel="noreferrer"
            className="btn-secondary text-base px-8 py-3.5"
          >
            <FaWhatsapp size={18} />
            Order on WhatsApp
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.8 }}
          className="flex flex-wrap items-center justify-center gap-6 text-sm text-gray-400 mt-2"
        >
          <span className="flex items-center gap-1.5">🛍️ Starting ₹99</span>
          <span className="text-blush-200">|</span>
          <span className="flex items-center gap-1.5">🇮🇳 All India Delivery</span>
          <span className="text-blush-200">|</span>
          <span className="flex items-center gap-1.5">
            <FiInstagram size={14} className="text-blush-400" />
            @rabi._.label
          </span>
        </motion.div>
      </div>
    </section>
  );
}
