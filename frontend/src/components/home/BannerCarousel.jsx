import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";

export default function BannerCarousel() {
  const [banners, setBanners] = useState([]);
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    fetch("/api/brand")
      .then((r) => r.json())
      .then((data) => {
        const active = (data.settings?.banners || []).filter((b) => b.active);
        setBanners(active);
      })
      .catch(() => {});
  }, []);

  // Auto-rotate every 4 seconds
  useEffect(() => {
    if (banners.length <= 1) return;
    const timer = setInterval(() => {
      setCurrent((i) => (i + 1) % banners.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [banners.length]);

  if (banners.length === 0) return null;

  const banner = banners[current];

  return (
    <div
      className="relative w-full overflow-hidden transition-all duration-700"
      style={{
        background: `linear-gradient(135deg, ${banner.bgFrom}, ${banner.bgTo})`,
      }}
    >
      <div className="max-w-7xl mx-auto px-4 py-5 sm:py-7 flex items-center justify-between gap-4">
        {/* Prev arrow */}
        {banners.length > 1 && (
          <button
            onClick={() => setCurrent((i) => (i - 1 + banners.length) % banners.length)}
            className="flex-shrink-0 w-8 h-8 rounded-full bg-white/40 hover:bg-white/70 flex items-center justify-center transition-all"
            style={{ color: banner.textColor }}
          >
            <FiChevronLeft size={18} />
          </button>
        )}

        {/* Content */}
        <div className="flex-1 text-center flex flex-col items-center gap-1.5">
          <div className="text-3xl sm:text-4xl">{banner.emoji}</div>
          <h2
            className="font-display text-lg sm:text-2xl font-bold leading-tight"
            style={{ color: banner.textColor }}
          >
            {banner.title}
          </h2>
          {banner.subtitle && (
            <p
              className="text-sm sm:text-base opacity-80"
              style={{ color: banner.textColor }}
            >
              {banner.subtitle}
            </p>
          )}
          {banner.buttonText && (
            <Link
              to={banner.buttonLink || "/shop"}
              className="mt-2 inline-block px-5 py-2 rounded-full text-sm font-bold shadow transition-all hover:scale-105 active:scale-95"
              style={{
                backgroundColor: banner.textColor,
                color: banner.bgFrom,
              }}
            >
              {banner.buttonText}
            </Link>
          )}
        </div>

        {/* Next arrow */}
        {banners.length > 1 && (
          <button
            onClick={() => setCurrent((i) => (i + 1) % banners.length)}
            className="flex-shrink-0 w-8 h-8 rounded-full bg-white/40 hover:bg-white/70 flex items-center justify-center transition-all"
            style={{ color: banner.textColor }}
          >
            <FiChevronRight size={18} />
          </button>
        )}
      </div>

      {/* Dot indicators */}
      {banners.length > 1 && (
        <div className="flex justify-center gap-1.5 pb-3">
          {banners.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrent(i)}
              className="h-1.5 rounded-full transition-all duration-300"
              style={{
                width: i === current ? "24px" : "6px",
                backgroundColor: i === current ? banner.textColor : banner.textColor + "55",
              }}
            />
          ))}
        </div>
      )}
    </div>
  );
}
