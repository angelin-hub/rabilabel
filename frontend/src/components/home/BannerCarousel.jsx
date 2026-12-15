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

  const banner = banners[current];

  return (
    <div
      className="hero-banner"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {/* Image */}
      <img
        src={banner.imageUrl}
        alt={banner.title || "Banner"}
        key={banner._id || current}
      />

      {/* Invisible clickable overlay — sits exactly over the printed "Shop Now" button in the image */}
      {banner.buttonText && (
        <Link
          to={banner.buttonLink || "/shop"}
          className="absolute z-10"
          style={{
            bottom: "10%",
            right: "6%",
            width: "20%",
            height: "10%",
            borderRadius: "9999px",
            backgroundColor: "transparent",
            cursor: "pointer",
          }}
          aria-label={banner.buttonText}
          title={banner.buttonText}
        />
      )}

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
              style={{ width: i === current ? "24px" : "8px", opacity: i === current ? 1 : 0.5 }}
            />
          ))}
        </div>
      )}
    </div>
  );
}
