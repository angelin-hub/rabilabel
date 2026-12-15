import { useEffect, useState, useCallback } from "react";
import { Link } from "react-router-dom";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";

export default function BannerCarousel() {
  const [banners, setBanners] = useState([]);
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    fetch("/api/brand")
      .then((r) => r.json())
      .then((data) => {
        const active = (data.settings?.banners || []).filter((b) => b.active && b.imageUrl);
        setBanners(active);
      })
      .catch(() => {});
  }, []);

  const next = useCallback(() => setCurrent((i) => (i + 1) % banners.length), [banners.length]);
  const prev = useCallback(() => setCurrent((i) => (i - 1 + banners.length) % banners.length), [banners.length]);

  useEffect(() => {
    if (banners.length <= 1 || paused) return;
    const timer = setInterval(next, 5000);
    return () => clearInterval(timer);
  }, [banners.length, paused, next]);

  if (banners.length === 0) return null;

  return (
    <div
      className="relative w-full overflow-hidden bg-gray-100"
      style={{ aspectRatio: "16/6" }}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {/* Slides */}
      {banners.map((banner, i) => (
        <div
          key={banner._id || i}
          className="absolute inset-0 transition-opacity duration-700"
          style={{ opacity: i === current ? 1 : 0, zIndex: i === current ? 1 : 0 }}
        >
          {/* Full width image */}
          <img
            src={banner.imageUrl}
            alt={banner.title || `Banner ${i + 1}`}
            className="w-full h-full object-cover"
          />

          {/* Text overlay — right side like reference */}
          {(banner.title || banner.subtitle || banner.buttonText) && (
            <div className="absolute inset-0 flex items-center justify-end">
              <div
                className="mr-6 sm:mr-14 lg:mr-24 max-w-[45%] sm:max-w-xs flex flex-col gap-2 sm:gap-3 text-right"
                style={{ color: banner.textColor || "#ffffff" }}
              >
                {banner.title && (
                  <h2
                    className="font-display text-xl sm:text-3xl lg:text-5xl font-bold leading-tight drop-shadow-lg"
                    style={{ color: banner.textColor || "#ffffff" }}
                  >
                    {banner.title}
                  </h2>
                )}
                {banner.subtitle && (
                  <p
                    className="text-xs sm:text-sm lg:text-base opacity-90 drop-shadow"
                    style={{ color: banner.textColor || "#ffffff" }}
                  >
                    {banner.subtitle}
                  </p>
                )}
                {banner.buttonText && (
                  <div className="flex justify-end mt-1">
                    <Link
                      to={banner.buttonLink || "/shop"}
                      className="inline-flex items-center gap-1.5 px-4 sm:px-6 py-2 sm:py-2.5 rounded-full text-xs sm:text-sm font-bold shadow-lg transition-all hover:scale-105 active:scale-95"
                      style={{
                        backgroundColor: banner.textColor || "#ffffff",
                        color: "#1a1a1a",
                      }}
                    >
                      {banner.buttonText} →
                    </Link>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      ))}

      {/* Prev / Next arrows */}
      {banners.length > 1 && (
        <>
          <button
            onClick={prev}
            className="absolute left-3 sm:left-5 top-1/2 -translate-y-1/2 z-10 w-9 h-9 sm:w-11 sm:h-11 rounded-full bg-black/30 hover:bg-black/50 backdrop-blur-sm text-white flex items-center justify-center transition-all"
          >
            <FiChevronLeft size={20} />
          </button>
          <button
            onClick={next}
            className="absolute right-3 sm:right-5 top-1/2 -translate-y-1/2 z-10 w-9 h-9 sm:w-11 sm:h-11 rounded-full bg-black/30 hover:bg-black/50 backdrop-blur-sm text-white flex items-center justify-center transition-all"
          >
            <FiChevronRight size={20} />
          </button>
        </>
      )}

      {/* Dot indicators */}
      {banners.length > 1 && (
        <div className="absolute bottom-3 left-0 right-0 flex justify-center gap-2 z-10">
          {banners.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrent(i)}
              className="h-2 rounded-full transition-all duration-300 bg-white"
              style={{
                width: i === current ? "24px" : "8px",
                opacity: i === current ? 1 : 0.5,
              }}
            />
          ))}
        </div>
      )}
    </div>
  );
}
