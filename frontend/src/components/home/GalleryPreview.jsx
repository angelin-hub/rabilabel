import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import SectionHeader from "@/components/ui/SectionHeader";
import EmptyState from "@/components/ui/EmptyState";
import { FiArrowRight } from "react-icons/fi";

export default function GalleryPreview() {
  const [photos, setPhotos] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/gallery?limit=6")
      .then((r) => r.json())
      .then((data) => setPhotos(data.photos || []))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  return (
    <section className="py-16 px-4 max-w-7xl mx-auto">
      <SectionHeader
        eyebrow="Style Gallery"
        title="From Our Collection"
        subtitle="A glimpse into our world of Korean-inspired fashion ♡"
      />

      {!loading && photos.length === 0 ? (
        <EmptyState
          icon="📸"
          title="Gallery coming soon ♡"
          description="Our photo collection will appear here once uploaded."
        />
      ) : (
        <>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4">
            {loading
              ? Array.from({ length: 6 }).map((_, i) => (
                  <div
                    key={i}
                    className="aspect-square rounded-2xl bg-blush-50 animate-pulse"
                  />
                ))
              : photos.map((photo, i) => (
                  <div
                    key={photo._id || photo.id}
                    className={`relative overflow-hidden rounded-2xl bg-blush-50 group cursor-pointer ${
                      i === 0
                        ? "col-span-2 md:col-span-1 md:row-span-2 aspect-auto min-h-[300px]"
                        : "aspect-square"
                    }`}
                  >
                    <img
                      src={photo.url}
                      alt={photo.alt || "Gallery photo"}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    {photo.caption && (
                      <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                        <p className="text-white text-sm font-medium">
                          {photo.caption}
                        </p>
                      </div>
                    )}
                  </div>
                ))}
          </div>
          {!loading && photos.length > 0 && (
            <div className="flex justify-center mt-8">
              <Link to="/gallery" className="btn-secondary gap-2">
                View Full Gallery
                <FiArrowRight size={16} />
              </Link>
            </div>
          )}
        </>
      )}
    </section>
  );
}
