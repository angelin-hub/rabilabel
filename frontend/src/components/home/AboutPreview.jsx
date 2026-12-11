import { Link } from "react-router-dom";
import { FiArrowRight, FiInstagram } from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";

export default function AboutPreview() {
  return (
    <section className="py-16 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="bg-gradient-to-br from-blush-50 via-white to-pink-50 rounded-3xl p-8 md:p-14 flex flex-col md:flex-row items-center gap-10 shadow-soft">
          <div className="hidden md:flex flex-col items-center gap-4 min-w-[160px]">
            <div className="w-32 h-32 rounded-full bg-blush-100 flex items-center justify-center text-5xl shadow-card">
              🛍️
            </div>
            <div className="flex gap-2 text-2xl">
              <span className="animate-float">🌸</span>
              <span className="animate-float" style={{ animationDelay: "0.5s" }}>
                ✨
              </span>
              <span className="animate-float" style={{ animationDelay: "1s" }}>
                ♡
              </span>
            </div>
          </div>

          <div className="flex flex-col gap-5 flex-1 text-center md:text-left">
            <span className="text-xs font-semibold tracking-widest uppercase text-blush-400">
              About the Brand
            </span>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-charcoal">
              RABI&apos;S LABEL ♡
            </h2>
            <p className="text-gray-500 leading-relaxed">
              We&apos;re a homegrown Korean-inspired fashion label for girls and
              women across India. From cute crop tops to baby tees and trendy
              oversized styles — everything starts at just ₹99.
            </p>
            <p className="text-gray-500 leading-relaxed">
              Shop our latest collections on Instagram or WhatsApp. We deliver
              everywhere in India 🇮🇳 — because every girl deserves to slay
              without breaking the bank.
            </p>

            <div className="flex flex-wrap gap-3 justify-center md:justify-start mt-2">
              <Link to="/about" className="btn-primary gap-2">
                Read Our Story
                <FiArrowRight size={16} />
              </Link>
              <a
                href="https://www.instagram.com/rabi._.label/"
                target="_blank"
                rel="noreferrer"
                className="btn-secondary gap-2"
              >
                <FiInstagram size={16} />
                Follow Us
              </a>
              <a
                href="https://wa.me/919566409117"
                target="_blank"
                rel="noreferrer"
                className="btn-ghost gap-2 text-green-600 hover:bg-green-50"
              >
                <FaWhatsapp size={16} />
                WhatsApp Us
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
