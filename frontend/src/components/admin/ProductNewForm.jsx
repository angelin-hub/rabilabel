import { useState } from "react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { FiSave, FiPlus, FiX } from "react-icons/fi";

const CATEGORIES = ["Crop Tops", "T-shirts", "Baby Tees", "Oversized", "Under ₹99", "Other"];
const PRESET_SIZES = ["XS", "S", "M", "L", "XL", "XXL", "Free Size"];

export default function ProductNewForm() {
  const navigate = useNavigate();
  const [saving, setSaving] = useState(false);
  const [newColor, setNewColor] = useState("");
  const [form, setForm] = useState({
    name: "",
    description: "",
    price: "",
    category: "Crop Tops",
    sizes: [],
    colors: [],
    inStock: true,
    featured: false,
    published: false,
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

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.price) {
      toast.error("Name and price are required.");
      return;
    }
    setSaving(true);
    try {
      const r = await fetch("/api/products", {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          price: parseFloat(form.price),
        }),
      });
      const data = await r.json();
      if (!r.ok) throw new Error(data.error || "Failed");

      const newId = String(data.product._id);
      toast.success("Product created! Now upload images ♡");
      navigate(`/admin/products/${newId}`);
    } catch (err) {
      toast.error(`Failed to save: ${err.message || err}`);
    } finally {
      setSaving(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-6">
      <div className="admin-card flex flex-col gap-5">
        <h2 className="font-semibold text-charcoal">Product Details</h2>
        <div>
          <label className="admin-label">Product Name *</label>
          <input
            type="text"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            className="admin-input"
            placeholder="e.g. Korean Crop Top – Pink Floral"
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
            placeholder="Describe the product – fabric, fit, style, etc."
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

      <div className="bg-blush-50 border border-blush-100 rounded-2xl p-4 text-sm text-blush-600">
        💡 After saving, you will be taken to the edit page where you can upload
        product images.
      </div>

      <div className="flex gap-3">
        <button
          type="submit"
          disabled={saving}
          className="btn-primary gap-2 disabled:opacity-70"
        >
          <FiSave size={16} />
          {saving ? "Saving…" : "Save & Upload Images →"}
        </button>
        <button
          type="button"
          onClick={() => navigate("/admin/products")}
          className="btn-secondary"
        >
          Cancel
        </button>
      </div>
    </form>
  );
}
