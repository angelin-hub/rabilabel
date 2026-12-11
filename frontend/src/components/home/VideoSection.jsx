import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import SectionHeader from "@/components/ui/SectionHeader";
import EmptyState from "@/components/ui/EmptyState";
import {
  FiArrowRight,
  FiInstagram,
  FiPlay,
  FiExternalLink,
} from "react-icons/fi";

export default function VideoSection() {
  const [videos, setVideos] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/videos?limit=3")
      .then((r) => r.json())
      .then((data) => setVideos(data.videos || []))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  return (
    <section className="py-16 px-4 max-w-7xl mx-auto">
      <SectionHeader
        eyebrow="Style Reels"
        title="Watch & Shop"
        subtitle="See our styles in action – follow us on Instagram for more! ✨"
      />

      {!loading && videos.length === 0 ? (
        <div className="flex flex-col items-center gap-6">
          <EmptyState
            icon="🎬"
            title="Videos coming soon ♡"
            description="Our style reels and product videos will appear here."
          />
          <a
            href="https://www.instagram.com/rabi._.label/"
            target="_blank"
            rel="noreferrer"
            className="btn-primary gap-2"
          >
            <FiInstagram size={18} />
            Follow @rabi._.label on Instagram
          </a>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
            {loading
              ? Array.from({ length: 3 }).map((_, i) => (
                  <div
                    key={i}
                    className="aspect-[9/16] rounded-2xl bg-blush-50 animate-pulse"
                  />
                ))
              : videos.map((video) => (
                  <VideoCard key={video._id} video={video} />
                ))}
          </div>

          {!loading && videos.length > 0 && (
            <div className="flex justify-center mt-8 gap-4 flex-wrap">
              <Link to="/videos" className="btn-secondary gap-2">
                View All Videos
                <FiArrowRight size={16} />
              </Link>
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
          )}
        </>
      )}
    </section>
  );
}

function VideoCard({ video }) {
  const [playing, setPlaying] = useState(false);

  if (video.type === "instagram") {
    return (
      <a
        href={video.url}
        target="_blank"
        rel="noreferrer"
        className="block rounded-3xl overflow-hidden shadow-card hover:shadow-card-hover transition-all duration-300 hover:-translate-y-1 group cursor-pointer"
      >
        <div className="aspect-[9/16] bg-gradient-to-br from-blush-50 via-pink-50 to-blush-100 flex flex-col items-center justify-center gap-4 p-6">
          <div className="relative">
            <div className="w-20 h-20 rounded-full bg-white shadow-card flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
              <FiInstagram className="text-blush-400" size={34} />
            </div>
            <div className="absolute inset-0 rounded-full bg-blush-400/80 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <FiPlay className="text-white ml-1" size={28} />
            </div>
          </div>
          <div className="text-center">
            <p className="font-bold text-blush-600 text-sm">
              {video.title || "Instagram Reel"}
            </p>
            {video.description && (
              <p className="text-xs text-blush-400 mt-1 line-clamp-2">
                {video.description}
              </p>
            )}
            <div className="mt-2 inline-flex items-center gap-1 px-3 py-1.5 bg-blush-400 text-white text-xs font-bold rounded-full group-hover:bg-blush-500 transition-colors">
              <FiExternalLink size={11} />
              Watch on Instagram
            </div>
          </div>
        </div>
      </a>
    );
  }

  return (
    <div className="rounded-3xl overflow-hidden shadow-card hover:shadow-card-hover transition-all duration-300 hover:-translate-y-1 group">
      <div className="aspect-[9/16] relative bg-blush-50">
        {playing ? (
          <video
            src={video.url}
            controls
            autoPlay
            className="w-full h-full object-cover"
          />
        ) : (
          <>
            {video.thumbnail ? (
              <img
                src={video.thumbnail}
                alt={video.title}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full bg-gradient-to-br from-blush-100 to-pink-100" />
            )}
            <button
              type="button"
              onClick={() => setPlaying(true)}
              aria-label={`Play ${video.title || "video"}`}
              className="absolute inset-0 flex items-center justify-center"
            >
              <div className="w-16 h-16 rounded-full bg-white/90 backdrop-blur shadow-soft flex items-center justify-center group-hover:scale-110 transition-transform">
                <FiPlay className="text-blush-500 ml-1.5" size={24} />
              </div>
            </button>
            {video.title && (
              <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/50 to-transparent pointer-events-none">
                <p className="text-white text-sm font-semibold">{video.title}</p>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
