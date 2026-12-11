import { useEffect, useRef, useState } from "react";
import toast from "react-hot-toast";
import LoadingSpinner from "@/components/ui/LoadingSpinner";
import {
  FiUpload,
  FiTrash2,
  FiVideo,
  FiInstagram,
  FiPlus,
  FiEye,
  FiEyeOff,
} from "react-icons/fi";

function getVideoId(video) {
  return String(video._id || video.id || "");
}

export default function AdminVideosClient() {
  const [videos, setVideos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [tab, setTab] = useState("instagram");
  const [igForm, setIgForm] = useState({ url: "", title: "", description: "" });
  const [addingIg, setAddingIg] = useState(false);
  const fileInputRef = useRef(null);

  const fetchVideos = async () => {
    try {
      const r = await fetch("/api/admin/videos", { credentials: "include" });
      const data = await r.json();
      if (!r.ok) throw new Error(data.error || "Failed to load");
      setVideos(data.videos || []);
    } catch {
      toast.error("Failed to load videos");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchVideos();
  }, []);

  const addInstagramReel = async () => {
    if (!igForm.url) {
      toast.error("Please enter a URL");
      return;
    }
    setAddingIg(true);
    try {
      const r = await fetch("/api/videos", {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ type: "instagram", ...igForm }),
      });
      const data = await r.json();
      if (!r.ok) throw new Error(data.error || "Failed to add reel");
      if (data.video) {
        setVideos((prev) => [...prev, data.video]);
        setIgForm({ url: "", title: "", description: "" });
        toast.success("Instagram Reel added! ✨");
      }
    } catch {
      toast.error("Failed to add reel");
    } finally {
      setAddingIg(false);
    }
  };

  const handleVideoFile = async (files) => {
    setUploading(true);
    for (let i = 0; i < files.length; i++) {
      const file = files[i];
      if (!file.type.startsWith("video/")) continue;
      try {
        if (file.size > 10 * 1024 * 1024) {
          toast.error(
            "Video too large (max 10MB). Use an Instagram Reel link instead for large videos."
          );
          continue;
        }
        const reader = new FileReader();
        const dataUrl = await new Promise((resolve, reject) => {
          reader.onload = (e) => resolve(e.target?.result);
          reader.onerror = reject;
          reader.readAsDataURL(file);
        });
        const r = await fetch("/api/videos", {
          method: "POST",
          credentials: "include",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ type: "upload", dataUrl, title: file.name }),
        });
        const data = await r.json();
        if (!r.ok) throw new Error(data.error || "Upload failed");
        if (data.video) setVideos((prev) => [...prev, data.video]);
        toast.success("Video uploaded! ✨");
      } catch (err) {
        toast.error(`Failed: ${err.message || err}`);
      }
    }
    setUploading(false);
  };

  const togglePublish = async (video) => {
    const id = getVideoId(video);
    try {
      const r = await fetch(`/api/videos/${id}`, {
        method: "PUT",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ published: !video.published }),
      });
      if (!r.ok) throw new Error("Failed");
      setVideos((prev) =>
        prev.map((v) =>
          getVideoId(v) === id ? { ...v, published: !v.published } : v
        )
      );
      toast.success(video.published ? "Video hidden" : "Video published ✨");
    } catch {
      toast.error("Failed to update");
    }
  };

  const deleteVideo = async (id) => {
    if (!confirm("Delete this video?")) return;
    try {
      const r = await fetch(`/api/videos/${id}`, {
        method: "DELETE",
        credentials: "include",
      });
      if (!r.ok) throw new Error("Failed");
      setVideos((prev) => prev.filter((v) => getVideoId(v) !== id));
      toast.success("Video deleted");
    } catch {
      toast.error("Failed to delete");
    }
  };

  if (loading) return <LoadingSpinner />;

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="font-display text-3xl font-bold text-charcoal">
          Videos
        </h1>
        <p className="text-sm text-gray-400 mt-1">
          {videos.length} videos total
        </p>
      </div>

      <div className="admin-card flex flex-col gap-5">
        <div className="flex gap-2 p-1 bg-gray-100 rounded-xl w-fit">
          <button
            onClick={() => setTab("instagram")}
            className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all ${
              tab === "instagram"
                ? "bg-white shadow text-blush-600"
                : "text-gray-500 hover:text-gray-700"
            }`}
          >
            <FiInstagram className="inline mr-1.5" size={14} />
            Instagram Reel
          </button>
          <button
            onClick={() => setTab("upload")}
            className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all ${
              tab === "upload"
                ? "bg-white shadow text-blush-600"
                : "text-gray-500 hover:text-gray-700"
            }`}
          >
            <FiUpload className="inline mr-1.5" size={14} />
            Upload Video
          </button>
        </div>

        {tab === "instagram" ? (
          <div className="flex flex-col gap-4">
            <p className="text-sm text-gray-500">
              Paste your Instagram Reel URL — customers will be redirected to
              Instagram to watch it.
            </p>
            <div>
              <label className="admin-label">Instagram Reel URL *</label>
              <input
                type="url"
                value={igForm.url}
                onChange={(e) => setIgForm({ ...igForm, url: e.target.value })}
                className="admin-input"
                placeholder="https://www.instagram.com/reel/..."
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="admin-label">Title (optional)</label>
                <input
                  type="text"
                  value={igForm.title}
                  onChange={(e) =>
                    setIgForm({ ...igForm, title: e.target.value })
                  }
                  className="admin-input"
                  placeholder="e.g. New Crop Top Drop ✨"
                />
              </div>
              <div>
                <label className="admin-label">Description (optional)</label>
                <input
                  type="text"
                  value={igForm.description}
                  onChange={(e) =>
                    setIgForm({ ...igForm, description: e.target.value })
                  }
                  className="admin-input"
                  placeholder="Short description..."
                />
              </div>
            </div>
            <button
              onClick={addInstagramReel}
              disabled={addingIg}
              className="btn-primary w-fit gap-2 disabled:opacity-70"
            >
              <FiPlus size={16} />
              {addingIg ? "Adding…" : "Add Instagram Reel"}
            </button>
          </div>
        ) : (
          <div
            className="border-2 border-dashed border-blush-200 rounded-2xl p-10 text-center cursor-pointer hover:border-blush-400 hover:bg-blush-50 transition-all"
            onClick={() => fileInputRef.current?.click()}
          >
            <input
              ref={fileInputRef}
              type="file"
              accept="video/*"
              multiple
              className="hidden"
              onChange={(e) => e.target.files && handleVideoFile(e.target.files)}
            />
            <FiVideo className="mx-auto text-blush-300 mb-3" size={36} />
            <p className="font-semibold text-blush-500">
              {uploading ? "Uploading video…" : "Click to upload video"}
            </p>
            <p className="text-sm text-gray-400 mt-1">
              MP4, MOV, WEBM supported
            </p>
          </div>
        )}
      </div>

      {videos.length === 0 ? (
        <div className="admin-card flex flex-col items-center gap-4 py-16 text-center">
          <FiVideo className="text-blush-200" size={48} />
          <p className="font-display italic text-gray-400 text-lg">
            No videos yet
          </p>
          <p className="text-sm text-gray-300">
            Add Instagram Reels or upload videos above
          </p>
        </div>
      ) : (
        <div className="admin-card overflow-hidden p-0">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-gray-50 border-b border-gray-100">
                  <th className="text-left px-5 py-3 font-semibold text-gray-600">
                    Video
                  </th>
                  <th className="text-left px-5 py-3 font-semibold text-gray-600 hidden sm:table-cell">
                    Type
                  </th>
                  <th className="text-left px-5 py-3 font-semibold text-gray-600">
                    Status
                  </th>
                  <th className="text-right px-5 py-3 font-semibold text-gray-600">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {videos.map((video) => {
                  const videoId = getVideoId(video);
                  return (
                    <tr
                      key={videoId}
                      className="hover:bg-gray-50 transition-colors"
                    >
                      <td className="px-5 py-3">
                        <div className="flex items-center gap-3">
                          <div className="w-12 h-12 rounded-xl bg-blush-50 flex items-center justify-center flex-shrink-0">
                            {video.type === "instagram" ? (
                              <FiInstagram
                                className="text-blush-400"
                                size={20}
                              />
                            ) : (
                              <FiVideo className="text-blush-400" size={20} />
                            )}
                          </div>
                          <div>
                            <p className="font-semibold text-charcoal">
                              {video.title || "Untitled"}
                            </p>
                            {video.description && (
                              <p className="text-xs text-gray-400 line-clamp-1">
                                {video.description}
                              </p>
                            )}
                          </div>
                        </div>
                      </td>
                      <td className="px-5 py-3 hidden sm:table-cell">
                        <span className="px-2.5 py-1 bg-blush-50 text-blush-500 rounded-full text-xs font-medium capitalize">
                          {video.type}
                        </span>
                      </td>
                      <td className="px-5 py-3">
                        <span
                          className={`px-2.5 py-1 rounded-full text-xs font-semibold ${
                            video.published
                              ? "bg-green-100 text-green-700"
                              : "bg-gray-100 text-gray-500"
                          }`}
                        >
                          {video.published ? "Published" : "Hidden"}
                        </span>
                      </td>
                      <td className="px-5 py-3">
                        <div className="flex items-center justify-end gap-1">
                          <button
                            onClick={() => togglePublish(video)}
                            title={video.published ? "Hide" : "Publish"}
                            className="p-2 rounded-lg hover:bg-gray-100 text-gray-400 hover:text-gray-600 transition-all"
                          >
                            {video.published ? (
                              <FiEyeOff size={15} />
                            ) : (
                              <FiEye size={15} />
                            )}
                          </button>
                          <button
                            onClick={() => deleteVideo(videoId)}
                            className="p-2 rounded-lg hover:bg-red-50 text-gray-400 hover:text-red-500 transition-all"
                            title="Delete"
                          >
                            <FiTrash2 size={15} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
