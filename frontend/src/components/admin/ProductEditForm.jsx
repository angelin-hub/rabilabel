import { useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { compressImage } from "@/lib/imageUtils";
import { FiPlus, FiX, FiUpload, FiTrash2, FiSave } from "react-icons/fi";

const CATEGORIES = ["Crop Tops", "T-shirts", "Baby Tees", "Oversized", "Under ₹99", "Other"];
const PRESET_SIZES = ["XS", "S", "M", "L", "XL", "XXL", "Free Size"];

export default function ProductEditForm({ productId, initialData }) {
  const navigate = useNavigate();
  const fileInputRef = useRef(null);
  const [saving, setSaving] = useState(false);
  const [uploadingImages, setUploadingImages] = useState(false);
  const [newColor, setNewColor] = useState("");
  const [images, setImages] = useState(initialData.images || []);

  const [form, setForm] = useState({
    name: initialData.name,
    description: initialData.description,
    price: String(initialData.price),
    category: initialData.category,
    sizes: initialData.sizes,
    colors: initialData.colors,
    inStock: initialData.inStock,
    featured: initialData.featured,
    published: initialData.published,
  });

  const toggleSize = (size) => {
    setForm((prev) => ({
      ...prev,
      sizes: prev.sizes.includes(size)
        ? prev.sizes.filter((s) => s !== size)
        : [...prev.sizes, size],
    }));
  };

  const addColor = () => {
    const c = newColor.trim();
    if (c && !form.colors.includes(c)) {
      setForm((prev) => ({ ...prev, colors: [...prev.colors, c] }));
    }
    setNewColor("");
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const r = await fetch(`/api/products/${productId}`, {
        method: "PUT",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, price: parseFloat(form.price) }),
      });
      if (!r.ok) throw new Error("Save failed");
      toast.success("Product updated ✨");
    } catch {
      toast.error("Failed to save product");
    } finally {
      setSaving(false);
    }
  };

  const handleImageFiles = async (files) => {
    setUploadingImages(true);
    let uploaded = 0;
    for (let i = 0; i < files.length; i++) {
      const file = files[i];
      if (!file.type.startsWith("image/")) continue;
      try {
        const dataUrl = await compressImage(file);
        const r = await fetch(`/api/products/${productId}/images`, {
          method: "POST",
          credentials: "include",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ dataUrl, order: images.length + i }),
        });
        const data = await r.json();
        if (!r.ok) throw new Error(data.error || "Failed");
        if (data.image) {
          setImages((prev) => [
            ...prev,
            {
              id: String(data.image._id || data.image.id || ""),
              url: data.image.url,
              alt: data.image.alt || "",
              order: data.image.order || 0,
              publicId: data.image.publicId || "",
            },
          ]);
          uploaded++;
        }
      } catch (err) {
        toast.error(`Upload failed: ${err.message || err}`);
      }
    }
    setUploadingImages(false);
    if (uploaded > 0) {
      toast.success(`${uploaded} image${uploaded > 1 ? "s" : ""} uploaded! ✨`);
    }
  };

  const deleteImage = async (imageId, publicId) => {
    if (!confirm("Delete this image?")) return;
    try {
      const r = await fetch(`/api/products/${productId}/images`, {
        method: "DELETE",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ imageId, publicId }),
      });
      if (!r.ok) throw new Error("Delete failed");
      setImages((prev) => prev.filter((img) => img.id !== imageId));
      toast.success("Image deleted");
    } catch {
      toast.error("Failed to delete image");
    }
  };

  return (
    <form onSubmit={handleSave} className="flex flex-col gap-6">
      <div className="admin-card flex flex-col gap-4">
        <div className="flex items-center justify-between flex-wrap gap-2">
          <h2 className="font-semibold text-charcoal flex items-center gap-2">
            Product Images
            <span className="text-xs bg-blush-100 text-blush-500 px-2 py-0.5 rounded-full">
              {images.length} uploaded
            </span>
          </h2>
          <p className="text-xs text-gray-400">First image is the main photo</p>
        </div>

        <div
          className="border-2 border-dashed border-blush-200 rounded-2xl p-10 text-center cursor-pointer hover:border-blush-400 hover:bg-blush-50 transition-all"
          onClick={() => fileInputRef.current?.click()}
          onDragOver={(e) => e.preventDefault()}
          onDrop={(e) => {
            e.preventDefault();
            if (e.dataTransfer.files) handleImageFiles(e.dataTransfer.files);
          }}
        >
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            multiple
            className="hidden"
            onChange={(e) => e.target.files && handleImageFiles(e.target.files)}
          />
          <div className="flex flex-col items-center gap-3">
            <div className="w-16 h-16 rounded-full bg-blush-50 flex items-center justify-center">
              <FiUpload
                className={
                  uploadingImages
                    ? "text-blush-400 animate-bounce"
                    : "text-blush-300"
                }
                size={28}
              />
            </div>
            <div>
              <p className="font-semibold text-blush-500 text-base">
                {uploadingImages
                  ? "Uploading images…"
                  : "Click here or drag & drop images"}
              </p>
              <p className="text-xs text-gray-400 mt-1">
                PNG, JPG, WEBP · Select multiple files at once
              </p>
            </div>
            <span className="px-5 py-2 bg-blush-400 text-white text-sm font-semibold rounded-full">
              Choose Photos
            </span>
          </div>
        </div>

        {images.length > 0 && (
          <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-3">
            {images.map((img, idx) => (
              <div
                key={img.id || idx}
                className="relative group aspect-square rounded-xl overflow-hidden bg-blush-50 shadow-card"
              >
                <img
                  src={img.url}
                  alt={img.alt || "Product image"}
                  className="w-full h-full object-cover"
                />
                {idx === 0 && (
                  <span className="absolute bottom-1 left-1 text-xs bg-blush-400 text-white px-1.5 py-0.5 rounded-full font-semibold">
                    Main
                  </span>
                )}
                <button
                  type="button"
                  onClick={() => deleteImage(img.id, img.publicId)}
                  className="absolute top-1 right-1 p-1.5 bg-red-500 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  <FiTrash2 size={12} />
                </button>
              </div>
            ))}
            <div
              className="aspect-square rounded-xl border-2 border-dashed border-blush-200 flex flex-col items-center justify-center gap-1 cursor-pointer hover:border-blush-400 hover:bg-blush-50 transition-all"
              onClick={() => fileInputRef.current?.click()}
            >
              <FiUpload className="text-blush-300" size={20} />
              <span className="text-xs text-blush-400 font-medium">
                Add More
              </span>
            </div>
          </div>
        )}
      </div>

      <div className="admin-card flex flex-col gap-5">
        <h2 className="font-semibold text-charcoal">Product Details</h2>
        <div>
          <label className="admin-label">Product Name *</label>
          <input
            type="text"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            className="admin-input"
            placeholder="e.g. Korean Crop Top"
            required
          />
        </div>
        <div>
          <label className="admin-label">Description</label>
          <textarea
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
            rows={4}
            className="admin-input resize-none"
            placeholder="Describe the product..."
          />
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="admin-label">Price (₹) *</label>
            <input
              type="number"
              min="0"
              step="1"
              value={form.price}
              onChange={(e) => setForm({ ...form, price: e.target.value })}
              className="admin-input"
              placeholder="e.g. 199"
              required
            />
          </div>
          <div>
            <label className="admin-label">Category</label>
            <select
              value={form.category}
              onChange={(e) => setForm({ ...form, category: e.target.value })}
              className="admin-input"
            >
              {CATEGORIES.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      <div className="admin-card flex flex-col gap-4">
        <h2 className="font-semibold text-charcoal">Available Sizes</h2>
        <div className="flex flex-wrap gap-2">
          {PRESET_SIZES.map((size) => (
            <button
              key={size}
              type="button"
              onClick={() => toggleSize(size)}
              className={`px-4 py-2 rounded-xl text-sm font-semibold border-2 transition-all ${
                form.sizes.includes(size)
                  ? "border-blush-400 bg-blush-50 text-blush-600"
                  : "border-gray-200 text-gray-500 hover:border-blush-300"
              }`}
            >
              {size}
            </button>
          ))}
        </div>
        <p className="text-xs text-gray-400">
          Selected: {form.sizes.join(", ") || "None"}
        </p>
      </div>

      <div className="admin-card flex flex-col gap-4">
        <h2 className="font-semibold text-charcoal">Available Colours</h2>
        <div className="flex gap-2">
          <input
            type="text"
            value={newColor}
            onChange={(e) => setNewColor(e.target.value)}
            onKeyDown={(e) =>
              e.key === "Enter" && (e.preventDefault(), addColor())
            }
            className="admin-input flex-1"
            placeholder="e.g. Pink, White, Lilac"
          />
          <button
            type="button"
            onClick={addColor}
            className="admin-btn bg-blush-50 text-blush-500 hover:bg-blush-100 flex items-center gap-1 px-4"
          >
            <FiPlus size={16} /> Add
          </button>
        </div>
        {form.colors.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {form.colors.map((c) => (
              <span
                key={c}
                className="flex items-center gap-1.5 px-3 py-1.5 bg-blush-50 text-blush-600 rounded-full text-sm font-medium"
              >
                {c}
                <button
                  type="button"
                  onClick={() =>
                    setForm((p) => ({
                      ...p,
                      colors: p.colors.filter((x) => x !== c),
                    }))
                  }
                >
                  <FiX size={12} />
                </button>
              </span>
            ))}
          </div>
        )}
      </div>

      <div className="admin-card flex flex-col gap-4">
        <h2 className="font-semibold text-charcoal">Settings</h2>
        {[
          {
            key: "inStock",
            label: "In Stock",
            desc: "Product is available to order",
          },
          {
            key: "featured",
            label: "Featured",
            desc: "Show in Featured section on homepage",
          },
          {
            key: "published",
            label: "Published",
            desc: "Visible on the website",
          },
        ].map(({ key, label, desc }) => (
          <label key={key} className="flex items-center gap-4 cursor-pointer">
            <div className="relative">
              <input
                type="checkbox"
                checked={form[key]}
                onChange={(e) =>
                  setForm((p) => ({ ...p, [key]: e.target.checked }))
                }
                className="sr-only"
              />
              <div
                className={`w-11 h-6 rounded-full transition-all duration-200 ${
                  form[key] ? "bg-blush-400" : "bg-gray-200"
                }`}
              />
              <div
                className={`absolute top-0.5 w-5 h-5 bg-white rounded-full shadow transition-all duration-200 ${
                  form[key] ? "left-5" : "left-0.5"
                }`}
              />
            </div>
            <div>
              <p className="text-sm font-semibold text-charcoal">{label}</p>
              <p className="text-xs text-gray-400">{desc}</p>
            </div>
          </label>
        ))}
      </div>

      <div className="flex gap-3 flex-wrap">
        <button
          type="submit"
          disabled={saving}
          className="btn-primary gap-2 disabled:opacity-70"
        >
          <FiSave size={16} />
          {saving ? "Saving…" : "Save Changes"}
        </button>
        <button
          type="button"
          onClick={() => navigate("/admin/products")}
          className="btn-secondary"
        >
          ← Back to Products
        </button>
      </div>
    </form>
  );
}
