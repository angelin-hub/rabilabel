import { Link } from "react-router-dom";

const promos = [
  {
    emoji: "🎄",
    tag: "Limited Time",
    title: "Christmas Special",
    subtitle: "Festive styles just for you ✨",
    cta: "Shop Christmas",
    link: "/shop?category=Under ₹99",
    bg: "from-green-50 to-emerald-50",
    border: "border-green-200",
    tagColor: "bg-green-100 text-green-700",
    titleColor: "text-green-800",
    btnBg: "bg-green-600 hover:bg-green-700",
  },
  {
    emoji: "🏷️",
    tag: "Best Value",
    title: "Tops Under ₹99",
    subtitle: "Cute styles that won't break the bank 💕",
    cta: "Shop ₹99 Tops",
    link: "/shop?category=Under ₹99",
    bg: "from-blush-50 to-pink-50",
    border: "border-blush-200",
    tagColor: "bg-blush-100 text-blush-600",
    titleColor: "text-blush-600",
    btnBg: "bg-blush-500 hover:bg-blush-600",
  },
];

export default function PromoStrip() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {promos.map((p) => (
          <div
            key={p.title}
            className={`bg-gradient-to-br ${p.bg} border ${p.border} rounded-3xl p-6 flex flex-col gap-3 relative overflow-hidden`}
          >
            {/* Background emoji watermark */}
            <span className="absolute right-4 bottom-2 text-7xl opacity-10 select-none pointer-events-none">
              {p.emoji}
            </span>

            <span className={`text-xs font-bold px-2.5 py-1 rounded-full w-fit ${p.tagColor}`}>
              {p.tag}
            </span>

            <div className="flex items-center gap-3">
              <span className="text-3xl">{p.emoji}</span>
              <div>
                <h3 className={`font-display text-xl font-bold leading-tight ${p.titleColor}`}>
                  {p.title}
                </h3>
                <p className="text-sm text-gray-500 mt-0.5">{p.subtitle}</p>
              </div>
            </div>

            <Link
              to={p.link}
              className={`${p.btnBg} text-white text-sm font-bold px-5 py-2.5 rounded-full w-fit transition-all hover:scale-105 active:scale-95 shadow-md`}
            >
              {p.cta} →
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}
