import { useEffect, useState } from "react";
import PublicLayout from "@/components/layout/PublicLayout";
import SectionHeader from "@/components/ui/SectionHeader";
import EmptyState from "@/components/ui/EmptyState";
import LoadingSpinner from "@/components/ui/LoadingSpinner";
import { FiX, FiChevronLeft, FiChevronRight } from "react-icons/fi";

export default function GalleryPage() {
  const [photos, setPhotos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [lightbox, setLightbox] = useState(null);

  useEffect(() => {
    fetch("/api/gallery")
      .then((r) => r.json())
      .then((data) => setPhotos(data.photos || []))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const prev = () =>
    setLightbox((n) =>
      n !== null ? (n - 1 + photos.length) % photos.length : null
    );
  const next = () =>
    setLightbox((n) => (n !== null ? (n + 1) % photos.length : null));

  const handleKeyDown = (e) => {
    if (e.key === "ArrowLeft") prev();
    if (e.key === "ArrowRight") next();
    if (e.key === "Escape") setLightbox(null);
  };

  return (
    <PublicLayout>
      <div
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10"
        onKeyDown={handleKeyDown}
        tabIndex={0}
        style={{ outline: "none" }}
      >
        <SectionHeader
          eyebrow="Style Gallery"
          title="Photo Collection"
          subtitle="Explore our Korean-inspired fashion lookbook ♡"
        />

        {loading ? (
          <LoadingSpinner />
        ) : photos.length === 0 ? (
          <EmptyState
            icon="📸"
            title="Gallery coming soon ♡"
            description="Our photo collection will appear here once uploaded by the admin."
          />
        ) : (
          <div className="columns-2 sm:columns-3 md:columns-4 gap-4 space-y-4">
            {photos.map((photo, i) => (
              <div
                key={photo._id || photo.id}
                className="break-inside-avoid rounded-2xl overflow-hidden cursor-pointer group relative shadow-card hover:shadow-card-hover transition-all duration-300"
                onClick={() => setLightbox(i)}
              >
                <img
                  src={photo.url}
                  alt={photo.alt || "Gallery photo"}
                  className="w-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                {photo.caption && (
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-3">
                    <p className="text-white text-xs font-medium">
                      {photo.caption}
                    </p>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>

      {lightbox !== null && (
        <div
          className="fixed inset-0 z-[100] bg-black/90 flex items-center justify-center p-4"
          onClick={() => setLightbox(null)}
        >
          <button
            className="absolute top-4 right-4 text-white/80 hover:text-white p-2 rounded-full bg-white/10 hover:bg-white/20 transition-all"
            onClick={() => setLightbox(null)}
          >
            <FiX size={24} />
          </button>
          <button
            className="absolute left-4 top-1/2 -translate-y-1/2 text-white/80 hover:text-white p-2 rounded-full bg-white/10 hover:bg-white/20 transition-all"
            onClick={(e) => {
              e.stopPropagation();
              prev();
            }}
          >
            <FiChevronLeft size={28} />
          </button>
          <button
            className="absolute right-4 top-1/2 -translate-y-1/2 text-white/80 hover:text-white p-2 rounded-full bg-white/10 hover:bg-white/20 transition-all"
            onClick={(e) => {
              e.stopPropagation();
              next();
            }}
          >
            <FiChevronRight size={28} />
          </button>
          <div
            className="relative max-w-2xl w-full max-h-[85vh]"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={photos[lightbox].url}
              alt={photos[lightbox].alt || "Photo"}
              className="w-full h-auto object-contain rounded-2xl max-h-[80vh]"
            />
            {photos[lightbox].caption && (
              <p className="text-center text-white/80 text-sm mt-3">
                {photos[lightbox].caption}
              </p>
            )}
            <p className="text-center text-white/40 text-xs mt-1">
              {lightbox + 1} / {photos.length}
            </p>
          </div>
        </div>
      )}
    </PublicLayout>
  );
}
