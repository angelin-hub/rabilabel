import { Link } from "react-router-dom";
import PublicLayout from "@/components/layout/PublicLayout";
import { FiInstagram } from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";

const CATEGORIES = [
  "Korean-style Crop Tops",
  "Korean-style T-shirts",
  "Baby Tees",
  "Oversized T-shirts",
  "Trendy Women's Tops",
];

const VALUES = [
  {
    emoji: "🛍️",
    title: "Affordable",
    desc: "Starting from ₹99 — fashion for everyone.",
  },
  {
    emoji: "✨",
    title: "Trendy",
    desc: "Korean-inspired styles, always on point.",
  },
  { emoji: "🇮🇳", title: "All India", desc: "We deliver everywhere in India." },
];

export default function AboutPage() {
  return (
    <PublicLayout>
      <section className="bg-gradient-to-br from-blush-50 via-white to-pink-50 py-20 px-4">
        <div className="max-w-3xl mx-auto text-center flex flex-col gap-6">
          <span className="text-sm font-semibold tracking-widest uppercase text-blush-400">
            Our Story
          </span>
          <h1 className="font-display text-5xl font-bold text-charcoal">
            RABI&apos;S LABEL ♡
          </h1>
          <p className="text-xl text-gray-500 font-display italic">
            Your wardrobe&apos;s new crush ;)
          </p>
        </div>
      </section>

      <section className="py-16 px-4">
        <div className="max-w-3xl mx-auto flex flex-col gap-8">
          <div className="bg-white rounded-3xl p-8 shadow-soft border border-blush-100">
            <h2 className="font-display text-2xl font-bold text-charcoal mb-4">
              Who We Are
            </h2>
            <div className="flex flex-col gap-4 text-gray-500 leading-relaxed">
              <p>
                RABI&apos;S LABEL is a homegrown Indian fashion brand built for
                girls and women who love Korean-inspired style without paying
                Korean-inspired prices. We started with a simple mission: make
                cute, trendy fashion accessible to everyone across India.
              </p>
              <p>
                From adorable crop tops to cozy baby tees and chic oversized
                styles — every piece in our collection is handpicked to match
                the latest Korean street fashion trends. And the best part?
                Everything starts at just ₹99.
              </p>
              <p>
                We believe fashion should be fun, affordable, and for everyone.
                Whether you&apos;re dressing up for a day out or just want to
                slay in everyday style — RABI&apos;S LABEL has your back.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {VALUES.map((v) => (
              <div
                key={v.title}
                className="bg-white rounded-2xl p-6 text-center shadow-soft border border-blush-100 flex flex-col gap-2"
              >
                <span className="text-4xl">{v.emoji}</span>
                <h3 className="font-bold text-charcoal">{v.title}</h3>
                <p className="text-sm text-gray-400">{v.desc}</p>
              </div>
            ))}
          </div>

          <div className="bg-blush-50 rounded-3xl p-8">
            <h2 className="font-display text-2xl font-bold text-charcoal mb-4">
              What We Sell
            </h2>
            <div className="flex flex-wrap gap-3">
              {CATEGORIES.map((cat) => (
                <span
                  key={cat}
                  className="px-4 py-2 bg-white rounded-full text-sm font-medium text-blush-500 shadow-sm border border-blush-100"
                >
                  {cat}
                </span>
              ))}
            </div>
            <p className="text-sm text-gray-400 mt-4">
              Price range: ₹99 – ₹250 · Delivery across India
            </p>
          </div>

          <div className="text-center flex flex-col gap-4 items-center">
            <h2 className="font-display text-2xl font-bold text-charcoal">
              Ready to Shop?
            </h2>
            <div className="flex flex-wrap gap-3 justify-center">
              <Link to="/shop" className="btn-primary gap-2">
                Browse Collection
              </Link>
              <a
                href="https://wa.me/919566409117"
                target="_blank"
                rel="noreferrer"
                className="btn-secondary gap-2"
              >
                <FaWhatsapp size={16} />
                WhatsApp Us
              </a>
              <a
                href="https://www.instagram.com/rabi._.label/"
                target="_blank"
                rel="noreferrer"
                className="btn-ghost gap-2"
              >
                <FiInstagram size={16} />
                Instagram
              </a>
            </div>
          </div>
        </div>
      </section>
    </PublicLayout>
  );
}
