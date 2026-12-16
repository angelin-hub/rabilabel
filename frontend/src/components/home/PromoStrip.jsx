import { Link } from "react-router-dom";

const promos = [
  {
    image: "/promo-christmas.png",
    alt: "Rabi's Christmas Offer",
    link: "/shop?category=Under ₹99",
  },
  {
    image: "/promo-99.png",
    alt: "Tops Under ₹99",
    link: "/shop?category=Under ₹99",
  },
];

export default function PromoStrip() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {promos.map((p) => (
          <Link
            key={p.alt}
            to={p.link}
            className="block rounded-3xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 hover:scale-[1.02] active:scale-[0.98]"
          >
            <img
              src={p.image}
              alt={p.alt}
              className="w-full h-auto block"
            />
          </Link>
        ))}
      </div>
    </div>
  );
}
