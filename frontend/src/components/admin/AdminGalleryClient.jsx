import { useEffect, useRef, useState } from "react";
import toast from "react-hot-toast";
import LoadingSpinner from "@/components/ui/LoadingSpinner";
import { compressImage } from "@/lib/imageUtils";
import { FiUpload, FiTrash2, FiImage } from "react-icons/fi";

export default function AdminGalleryClient() {
  const [photos, setPhotos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState("");
  const fileInputRef = useRef(null);

  const fetchPhotos = async () => {
    try {
      const r = await fetch("/api/admin/gallery", { credentials: "include" });
      const data = await r.json();
      if (!r.ok) throw new Error(data.error || "Failed to load");
      setPhotos(data.photos || []);
    } catch {
      toast.error("Failed to load photos");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPhotos();
  }, []);

  const handleFiles = async (files) => {
    setUploading(true);
    const total = files.length;
    let uploadedCount = 0;
    for (let i = 0; i < total; i++) {
      const file = files[i];
      if (!file.type.startsWith("image/")) continue;
      setUploadProgress(`Uploading ${i + 1} of ${total}…`);
      try {
        const dataUrl = await compressImage(file);
        const r = await fetch("/api/gallery", {
          method: "POST",
          credentials: "include",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ dataUrl, order: photos.length + i }),
        });
        const data = await r.json();
        if (!r.ok) throw new Error(data.error || "Upload failed");
        if (data.photo) {
          setPhotos((prev) => [...prev, data.photo]);
          uploadedCount++;
        }
      } catch (err) {
        toast.error(`Failed to upload ${file.name}: ${err.message || err}`);
      }
    }
    setUploading(false);
    setUploadProgress("");
    if (uploadedCount > 0) {
      toast.success(
        `${uploadedCount} photo${uploadedCount > 1 ? "s" : ""} uploaded! ✨`
      );
    }
  };

  const deletePhoto = async (id) => {
    if (!confirm("Delete this photo?")) return;
    try {
      const r = await fetch("/api/gallery", {
        method: "DELETE",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id }),
      });
      if (!r.ok) throw new Error("Delete failed");
      setPhotos((prev) => prev.filter((p) => p._id !== id));
      toast.success("Photo deleted");
    } catch {
      toast.error("Failed to delete photo");
    }
  };

  if (loading) return <LoadingSpinner />;

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="font-display text-3xl font-bold text-charcoal">
          Gallery
        </h1>
        <p className="text-sm text-gray-400 mt-1">{photos.length} photos</p>
      </div>

      <div
        className="border-2 border-dashed border-blush-200 rounded-2xl p-10 text-center cursor-pointer hover:border-blush-400 hover:bg-blush-50 transition-all"
        onClick={() => !uploading && fileInputRef.current?.click()}
        onDragOver={(e) => e.preventDefault()}
        onDrop={(e) => {
          e.preventDefault();
          if (e.dataTransfer.files) handleFiles(e.dataTransfer.files);
        }}
      >
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          multiple
          className="hidden"
          onChange={(e) => e.target.files && handleFiles(e.target.files)}
        />
        <FiUpload
          className={`mx-auto mb-3 ${
            uploading ? "text-blush-400 animate-bounce" : "text-blush-300"
          }`}
          size={36}
        />
        <p className="font-semibold text-blush-500">
          {uploading ? uploadProgress : "Click or drag photos here to upload"}
        </p>
        <p className="text-sm text-gray-400 mt-1">
          PNG, JPG, WEBP – multiple files supported
        </p>
      </div>

      {photos.length === 0 ? (
        <div className="admin-card flex flex-col items-center gap-4 py-16 text-center">
          <FiImage className="text-blush-200" size={48} />
          <p className="font-display italic text-gray-400 text-lg">
            No photos yet
          </p>
          <p className="text-sm text-gray-300">
            Upload photos to display in the gallery
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
          {photos.map((photo) => (
            <div
              key={photo._id}
              className="relative group aspect-square rounded-2xl overflow-hidden bg-blush-50 shadow-card"
            >
              <img
                src={photo.url}
                alt={photo.alt || "Gallery photo"}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <button
                  onClick={() => deletePhoto(photo._id)}
                  className="p-2.5 bg-red-500 text-white rounded-xl hover:bg-red-600 transition-colors"
                >
                  <FiTrash2 size={18} />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
