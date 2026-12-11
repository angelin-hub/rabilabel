import { useEffect, useState } from "react";
import PublicLayout from "@/components/layout/PublicLayout";
import SectionHeader from "@/components/ui/SectionHeader";
import EmptyState from "@/components/ui/EmptyState";
import LoadingSpinner from "@/components/ui/LoadingSpinner";
import { FiInstagram, FiPlay, FiExternalLink } from "react-icons/fi";

export default function VideosPage() {
  const [videos, setVideos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [playing, setPlaying] = useState(null);

  useEffect(() => {
    fetch("/api/videos")
      .then((r) => r.json())
      .then((data) => setVideos(data.videos || []))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  return (
    <PublicLayout>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <SectionHeader
          eyebrow="Watch & Shop"
          title="Style Videos"
          subtitle="See our styles in action — tap to watch! 🎬"
        />

        {loading ? (
          <LoadingSpinner />
        ) : videos.length === 0 ? (
          <div className="flex flex-col items-center gap-6">
            <EmptyState
              icon="🎬"
              title="Videos coming soon ♡"
              description="Our style reels and product videos will appear here once uploaded."
            />
            <a
              href="https://www.instagram.com/rabi._.label/"
              target="_blank"
              rel="noreferrer"
              className="btn-primary gap-2"
            >
              <FiInstagram size={18} />
              Follow us on Instagram for Reels
            </a>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            {videos.map((video) => (
              <VideoCard
                key={video._id}
                video={video}
                isPlaying={playing === video._id}
                onPlay={() => setPlaying(video._id)}
              />
            ))}
          </div>
        )}
      </div>
    </PublicLayout>
  );
}

function VideoCard({ video, isPlaying, onPlay }) {
  if (video.type === "instagram") {
    return (
      <a
        href={video.url}
        target="_blank"
        rel="noreferrer"
        className="block rounded-3xl overflow-hidden shadow-card hover:shadow-card-hover transition-all duration-300 hover:-translate-y-1 group cursor-pointer"
      >
        <div className="aspect-[9/16] bg-gradient-to-br from-blush-50 via-pink-50 to-blush-100 flex flex-col items-center justify-center gap-5 p-6 relative">
          <div className="relative">
            <div className="w-24 h-24 rounded-full bg-white shadow-card flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
              <FiInstagram className="text-blush-400" size={40} />
            </div>
            <div className="absolute inset-0 rounded-full bg-blush-400/80 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <FiPlay className="text-white ml-1" size={32} />
            </div>
          </div>

          <div className="text-center">
            <p className="font-bold text-blush-600 text-base">
              {video.title || "Instagram Reel"}
            </p>
            {video.description && (
              <p className="text-xs text-blush-400 mt-1 line-clamp-2">
                {video.description}
              </p>
            )}
            <div className="mt-3 inline-flex items-center gap-1.5 px-4 py-2 bg-blush-400 text-white text-xs font-bold rounded-full group-hover:bg-blush-500 transition-colors">
              <FiExternalLink size={12} />
              Watch on Instagram
            </div>
          </div>
        </div>
      </a>
    );
  }

  return (
    <div className="rounded-3xl overflow-hidden shadow-card hover:shadow-card-hover transition-all duration-300 hover:-translate-y-1">
      <div className="aspect-[9/16] relative bg-blush-50">
        {isPlaying ? (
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
              onClick={onPlay}
              className="absolute inset-0 flex items-center justify-center group"
            >
              <div className="w-20 h-20 rounded-full bg-white/90 backdrop-blur shadow-soft flex items-center justify-center group-hover:scale-110 transition-transform">
                <FiPlay className="text-blush-500 ml-1.5" size={28} />
              </div>
            </button>
          </>
        )}
      </div>
      {(video.title || video.description) && (
        <div className="bg-white p-4">
          {video.title && (
            <p className="font-semibold text-sm text-charcoal">{video.title}</p>
          )}
          {video.description && (
            <p className="text-xs text-gray-400 mt-1 line-clamp-2">
              {video.description}
            </p>
          )}
        </div>
      )}
    </div>
  );
}
