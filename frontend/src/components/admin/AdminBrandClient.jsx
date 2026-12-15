import { useEffect, useRef, useState } from "react";
import toast from "react-hot-toast";
import LoadingSpinner from "@/components/ui/LoadingSpinner";
import { FiUpload, FiSave, FiPlus, FiTrash2, FiToggleLeft, FiToggleRight, FiImage, FiEdit2 } from "react-icons/fi";

const DEFAULT_BANNER = {
  title: "",
  subtitle: "",
  buttonText: "Shop Now",
  buttonLink: "/shop",
  textColor: "#ffffff",
  active: true,
};

export default function AdminBrandClient() {
  const [settings, setSettings] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [logoPreview, setLogoPreview] = useState(null);
  const [logoDataUrl, setLogoDataUrl] = useState(null);

  // Banner form state
  const [showBannerForm, setShowBannerForm] = useState(false);
  const [newBanner, setNewBanner] = useState({ ...DEFAULT_BANNER });
  const [bannerImagePreview, setBannerImagePreview] = useState(null);
  const [bannerImageDataUrl, setBannerImageDataUrl] = useState(null);
  const [addingBanner, setAddingBanner] = useState(false);

  // Edit banner state
  const [editingBanner, setEditingBanner] = useState(null); // banner object being edited
  const [editImagePreview, setEditImagePreview] = useState(null);
  const [editImageDataUrl, setEditImageDataUrl] = useState(null);
  const [savingEdit, setSavingEdit] = useState(false);

  const logoFileRef = useRef(null);
  const bannerFileRef = useRef(null);
  const editBannerFileRef = useRef(null);

  useEffect(() => {
    fetch("/api/brand", { credentials: "include" })
      .then(async (r) => {
        const data = await r.json();
        if (!r.ok) throw new Error(data.error || "Failed to load");
        return data;
      })
      .then((data) => {
        setSettings(data.settings);
        if (data.settings?.logoUrl) setLogoPreview(data.settings.logoUrl);
      })
      .catch(() => toast.error("Failed to load brand settings"))
      .finally(() => setLoading(false));
  }, []);

  const handleLogoFile = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      setLogoPreview(ev.target?.result);
      setLogoDataUrl(ev.target?.result);
    };
    reader.readAsDataURL(file);
  };

  const handleBannerImageFile = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      setBannerImagePreview(ev.target?.result);
      setBannerImageDataUrl(ev.target?.result);
    };
    reader.readAsDataURL(file);
  };

  const handleSave = async () => {
    if (!settings) return;
    setSaving(true);
    try {
      const payload = {
        tagline: settings.tagline,
        description: settings.description,
        instagramUrl: settings.instagramUrl,
        whatsappNumber: settings.whatsappNumber,
        aboutContent: settings.aboutContent,
        deliveryInfo: settings.deliveryInfo,
        deliveryCharge: settings.deliveryCharge,
      };
      if (logoDataUrl) payload.logoDataUrl = logoDataUrl;
      const r = await fetch("/api/brand", {
        method: "PUT",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!r.ok) throw new Error("Save failed");
      toast.success("Brand settings saved! ✨");
      setLogoDataUrl(null);
    } catch {
      toast.error("Failed to save settings");
    } finally {
      setSaving(false);
    }
  };

  const handleAddBanner = async () => {
    if (!bannerImageDataUrl) {
      toast.error("Please upload a banner image");
      return;
    }
    setAddingBanner(true);
    try {
      const payload = { ...newBanner, imageDataUrl: bannerImageDataUrl };
      const r = await fetch("/api/brand/banners", {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await r.json();
      if (!r.ok) throw new Error(data.error);
      setSettings(data.settings);
      setNewBanner({ ...DEFAULT_BANNER });
      setBannerImagePreview(null);
      setBannerImageDataUrl(null);
      setShowBannerForm(false);
      toast.success("Banner added! ✨");
    } catch (err) {
      toast.error("Failed to add banner: " + err.message);
    } finally {
      setAddingBanner(false);
    }
  };

  const handleDeleteBanner = async (bannerId) => {
    if (!confirm("Delete this banner?")) return;
    try {
      const r = await fetch(`/api/brand/banners/${bannerId}`, {
        method: "DELETE",
        credentials: "include",
      });
      const data = await r.json();
      if (!r.ok) throw new Error(data.error);
      setSettings(data.settings);
      toast.success("Banner deleted");
    } catch {
      toast.error("Failed to delete banner");
    }
  };

  const handleToggleBanner = async (banner) => {
    try {
      const r = await fetch(`/api/brand/banners/${banner._id}`, {
        method: "PUT",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...banner, active: !banner.active }),
      });
      const data = await r.json();
      if (!r.ok) throw new Error(data.error);
      setSettings(data.settings);
      toast.success(banner.active ? "Banner hidden" : "Banner shown");
    } catch {
      toast.error("Failed to update banner");
    }
  };

  const handleEditBannerImageFile = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      setEditImagePreview(ev.target?.result);
      setEditImageDataUrl(ev.target?.result);
    };
    reader.readAsDataURL(file);
  };

  const startEditBanner = (banner) => {
    setEditingBanner({ ...banner });
    setEditImagePreview(banner.imageUrl || null);
    setEditImageDataUrl(null);
    setShowBannerForm(false); // close add form if open
  };

  const handleSaveEdit = async () => {
    if (!editingBanner) return;
    setSavingEdit(true);
    try {
      const payload = { ...editingBanner };
      if (editImageDataUrl) payload.imageDataUrl = editImageDataUrl;
      const r = await fetch(`/api/brand/banners/${editingBanner._id}`, {
        method: "PUT",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await r.json();
      if (!r.ok) throw new Error(data.error);
      setSettings(data.settings);
      setEditingBanner(null);
      setEditImagePreview(null);
      setEditImageDataUrl(null);
      toast.success("Banner updated! ✨");
    } catch (err) {
      toast.error("Failed to update banner: " + err.message);
    } finally {
      setSavingEdit(false);
    }
  };

  const resetBannerForm = () => {
    setShowBannerForm(false);
    setNewBanner({ ...DEFAULT_BANNER });
    setBannerImagePreview(null);
    setBannerImageDataUrl(null);
  };

  if (loading) return <LoadingSpinner />;
  if (!settings) return null;

  const update = (key, value) =>
    setSettings((prev) => (prev ? { ...prev, [key]: value } : prev));

  return (
    <div className="max-w-2xl flex flex-col gap-6">
      <div>
        <h1 className="font-display text-3xl font-bold text-charcoal">Brand Settings</h1>
        <p className="text-sm text-gray-400 mt-1">Manage your brand info, logo, banners and contact details</p>
      </div>

      {/* ── BANNERS ── */}
      <div className="admin-card flex flex-col gap-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="font-semibold text-charcoal">🖼️ Homepage Banners</h2>
            <p className="text-xs text-gray-400 mt-0.5">Full-width image banners shown on the homepage. Auto-rotate every 5 seconds.</p>
          </div>
          <button
            onClick={() => setShowBannerForm(!showBannerForm)}
            className="btn-primary text-xs py-1.5 px-3 gap-1"
          >
            <FiPlus size={13} />
            Add Banner
          </button>
        </div>

        {/* Existing banners list */}
        {(settings.banners || []).length === 0 && !showBannerForm && (
          <div className="text-center py-8 border-2 border-dashed border-gray-200 rounded-2xl">
            <FiImage size={32} className="mx-auto text-gray-300 mb-2" />
            <p className="text-sm text-gray-400">No banners yet.</p>
            <p className="text-xs text-gray-300 mt-0.5">Upload a festival or sale banner image to get started.</p>
          </div>
        )}

        <div className="flex flex-col gap-3">
          {(settings.banners || []).map((banner) => (
            <div key={banner._id} className="flex items-center gap-3 p-3 rounded-xl border border-gray-100 bg-gray-50">
              {/* Thumbnail */}
              <div className="w-20 h-12 rounded-lg overflow-hidden bg-gray-200 flex-shrink-0">
                {banner.imageUrl ? (
                  <img src={banner.imageUrl} alt={banner.title} className="w-full h-full object-cover" />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-gray-400">
                    <FiImage size={16} />
                  </div>
                )}
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-semibold text-sm text-charcoal truncate">{banner.title || "Untitled Banner"}</p>
                {banner.subtitle && <p className="text-xs text-gray-400 truncate">{banner.subtitle}</p>}
                <p className="text-xs text-gray-300 mt-0.5">{banner.buttonText} → {banner.buttonLink}</p>
              </div>
              <div className="flex items-center gap-2 flex-shrink-0">
                <button
                  onClick={() => startEditBanner(banner)}
                  className="text-blush-400 hover:text-blush-600 transition-colors"
                  title="Edit banner"
                >
                  <FiEdit2 size={15} />
                </button>
                <button
                  onClick={() => handleToggleBanner(banner)}
                  className={`transition-colors ${banner.active ? "text-green-500" : "text-gray-300"}`}
                  title={banner.active ? "Visible — click to hide" : "Hidden — click to show"}
                >
                  {banner.active ? <FiToggleRight size={24} /> : <FiToggleLeft size={24} />}
                </button>
                <button onClick={() => handleDeleteBanner(banner._id)} className="text-red-400 hover:text-red-600 transition-colors">
                  <FiTrash2 size={15} />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Edit banner form */}
        {editingBanner && (
          <div className="border border-blush-300 rounded-2xl p-4 flex flex-col gap-4 bg-blush-50/50">
            <div className="flex items-center justify-between">
              <p className="font-semibold text-sm text-charcoal flex items-center gap-1.5"><FiEdit2 size={14} /> Edit Banner</p>
              <button onClick={() => setEditingBanner(null)} className="text-xs text-gray-400 hover:text-gray-600">Cancel</button>
            </div>

            {/* Image upload */}
            <div>
              <label className="admin-label">Banner Image</label>
              <div
                onClick={() => editBannerFileRef.current?.click()}
                className="relative cursor-pointer rounded-xl overflow-hidden border-2 border-dashed border-blush-200 hover:border-blush-400 transition-all bg-white"
                style={{ aspectRatio: "16/5" }}
              >
                {editImagePreview ? (
                  <img src={editImagePreview} alt="Preview" className="w-full h-full object-cover" />
                ) : (
                  <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 text-gray-400">
                    <FiUpload size={24} />
                    <p className="text-sm">Click to change image</p>
                  </div>
                )}
                <div className="absolute inset-0 bg-black/30 opacity-0 hover:opacity-100 flex items-center justify-center transition-all">
                  <span className="text-white text-sm font-medium flex items-center gap-1.5"><FiUpload size={14} /> Change Image</span>
                </div>
              </div>
              <input ref={editBannerFileRef} type="file" accept="image/*" className="hidden" onChange={handleEditBannerImageFile} />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="col-span-2">
                <label className="admin-label">Title</label>
                <input type="text" value={editingBanner.title || ""} onChange={(e) => setEditingBanner((p) => ({ ...p, title: e.target.value }))} className="admin-input" placeholder="Banner title" />
              </div>
              <div className="col-span-2">
                <label className="admin-label">Subtitle</label>
                <input type="text" value={editingBanner.subtitle || ""} onChange={(e) => setEditingBanner((p) => ({ ...p, subtitle: e.target.value }))} className="admin-input" placeholder="Subtitle" />
              </div>
              <div>
                <label className="admin-label">Button Text</label>
                <input type="text" value={editingBanner.buttonText || ""} onChange={(e) => setEditingBanner((p) => ({ ...p, buttonText: e.target.value }))} className="admin-input" placeholder="Shop Now" />
              </div>
              <div>
                <label className="admin-label">Button Link</label>
                <input type="text" value={editingBanner.buttonLink || ""} onChange={(e) => setEditingBanner((p) => ({ ...p, buttonLink: e.target.value }))} className="admin-input" placeholder="/shop" />
              </div>
              <div className="col-span-2">
                <label className="admin-label">Text Color</label>
                <div className="flex gap-3 items-center">
                  <input type="color" value={editingBanner.textColor || "#ffffff"} onChange={(e) => setEditingBanner((p) => ({ ...p, textColor: e.target.value }))} className="w-10 h-9 rounded cursor-pointer border border-gray-200" />
                  <div className="flex gap-2">
                    {["#ffffff", "#1a1a1a", "#be185d", "#92400e", "#166534", "#5b21b6"].map((c) => (
                      <button key={c} onClick={() => setEditingBanner((p) => ({ ...p, textColor: c }))}
                        className="w-6 h-6 rounded-full border-2 transition-all"
                        style={{ backgroundColor: c, borderColor: editingBanner.textColor === c ? "#f9a8c9" : "#e5e7eb", transform: editingBanner.textColor === c ? "scale(1.2)" : "scale(1)" }}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <button onClick={handleSaveEdit} disabled={savingEdit} className="btn-primary text-sm gap-1.5 w-full">
              <FiSave size={14} />
              {savingEdit ? "Saving…" : "Save Changes"}
            </button>
          </div>
        )}

        {/* Add banner form */}
        {showBannerForm && (
          <div className="border border-blush-100 rounded-2xl p-4 flex flex-col gap-4 bg-blush-50/30">
            <p className="font-semibold text-sm text-charcoal">New Banner</p>

            {/* Image upload */}
            <div>
              <label className="admin-label">Banner Image *</label>
              <div
                onClick={() => bannerFileRef.current?.click()}
                className="relative cursor-pointer rounded-xl overflow-hidden border-2 border-dashed border-blush-200 hover:border-blush-400 transition-all bg-white"
                style={{ aspectRatio: "16/5" }}
              >
                {bannerImagePreview ? (
                  <img src={bannerImagePreview} alt="Preview" className="w-full h-full object-cover" />
                ) : (
                  <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 text-gray-400">
                    <FiUpload size={28} />
                    <p className="text-sm font-medium">Click to upload banner image</p>
                    <p className="text-xs text-gray-300">Recommended: 1200×400px or wider. JPG/PNG.</p>
                  </div>
                )}
                {bannerImagePreview && (
                  <div className="absolute inset-0 bg-black/30 opacity-0 hover:opacity-100 flex items-center justify-center transition-all">
                    <span className="text-white text-sm font-medium flex items-center gap-1.5"><FiUpload size={14} /> Change Image</span>
                  </div>
                )}
              </div>
              <input ref={bannerFileRef} type="file" accept="image/*" className="hidden" onChange={handleBannerImageFile} />
            </div>

            {/* Text fields */}
            <div className="grid grid-cols-2 gap-3">
              <div className="col-span-2">
                <label className="admin-label">Title (shown on banner)</label>
                <input
                  type="text"
                  value={newBanner.title}
                  onChange={(e) => setNewBanner((p) => ({ ...p, title: e.target.value }))}
                  className="admin-input"
                  placeholder="e.g. New Collection Arrived!"
                />
              </div>
              <div className="col-span-2">
                <label className="admin-label">Subtitle</label>
                <input
                  type="text"
                  value={newBanner.subtitle}
                  onChange={(e) => setNewBanner((p) => ({ ...p, subtitle: e.target.value }))}
                  className="admin-input"
                  placeholder="e.g. Fresh styles starting from ₹99"
                />
              </div>
              <div>
                <label className="admin-label">Button Text</label>
                <input
                  type="text"
                  value={newBanner.buttonText}
                  onChange={(e) => setNewBanner((p) => ({ ...p, buttonText: e.target.value }))}
                  className="admin-input"
                  placeholder="Shop Now"
                />
              </div>
              <div>
                <label className="admin-label">Button Link</label>
                <input
                  type="text"
                  value={newBanner.buttonLink}
                  onChange={(e) => setNewBanner((p) => ({ ...p, buttonLink: e.target.value }))}
                  className="admin-input"
                  placeholder="/shop"
                />
              </div>
              <div className="col-span-2">
                <label className="admin-label">Text Color (for title/subtitle/button)</label>
                <div className="flex gap-3 items-center">
                  <input
                    type="color"
                    value={newBanner.textColor}
                    onChange={(e) => setNewBanner((p) => ({ ...p, textColor: e.target.value }))}
                    className="w-10 h-9 rounded cursor-pointer border border-gray-200"
                  />
                  <div className="flex gap-2">
                    {["#ffffff", "#1a1a1a", "#be185d", "#92400e", "#166534", "#5b21b6"].map((c) => (
                      <button
                        key={c}
                        onClick={() => setNewBanner((p) => ({ ...p, textColor: c }))}
                        className="w-6 h-6 rounded-full border-2 transition-all"
                        style={{
                          backgroundColor: c,
                          borderColor: newBanner.textColor === c ? "#f9a8c9" : "#e5e7eb",
                          transform: newBanner.textColor === c ? "scale(1.2)" : "scale(1)",
                        }}
                      />
                    ))}
                  </div>
                  <span className="text-xs text-gray-400">{newBanner.textColor}</span>
                </div>
              </div>
            </div>

            <div className="flex gap-2">
              <button onClick={handleAddBanner} disabled={addingBanner} className="btn-primary text-sm gap-1.5 flex-1">
                <FiPlus size={14} />
                {addingBanner ? "Uploading…" : "Add Banner"}
              </button>
              <button onClick={resetBannerForm} className="btn-secondary text-sm flex-1">Cancel</button>
            </div>
          </div>
        )}
      </div>

      {/* ── LOGO ── */}
      <div className="admin-card flex flex-col gap-4">
        <h2 className="font-semibold text-charcoal">Brand Logo</h2>
        <div className="flex items-center gap-6">
          <div className="w-24 h-24 rounded-2xl bg-blush-50 border-2 border-dashed border-blush-200 flex items-center justify-center overflow-hidden">
            {logoPreview ? (
              <img src={logoPreview} alt="Logo" className="object-contain w-full h-full p-2" />
            ) : (
              <p className="text-xs text-blush-300 font-display italic text-center">No logo</p>
            )}
          </div>
          <div className="flex flex-col gap-2">
            <button onClick={() => logoFileRef.current?.click()} className="btn-secondary gap-2 text-sm">
              <FiUpload size={14} />
              {logoPreview ? "Change Logo" : "Upload Logo"}
            </button>
            <input ref={logoFileRef} type="file" accept="image/*" className="hidden" onChange={handleLogoFile} />
            <p className="text-xs text-gray-400">PNG or SVG recommended. Max 2MB.</p>
          </div>
        </div>
      </div>

      {/* ── BRAND CONTENT ── */}
      <div className="admin-card flex flex-col gap-5">
        <h2 className="font-semibold text-charcoal">Brand Content</h2>
        <div>
          <label className="admin-label">Brand Tagline</label>
          <input type="text" value={settings.tagline} onChange={(e) => update("tagline", e.target.value)} className="admin-input" placeholder="Your wardrobe's new crush ;)" />
        </div>
        <div>
          <label className="admin-label">Brand Description</label>
          <textarea value={settings.description} onChange={(e) => update("description", e.target.value)} rows={3} className="admin-input resize-none" />
        </div>
        <div>
          <label className="admin-label">About Us Content</label>
          <textarea value={settings.aboutContent} onChange={(e) => update("aboutContent", e.target.value)} rows={5} className="admin-input resize-none" />
        </div>
      </div>

      {/* ── CONTACT ── */}
      <div className="admin-card flex flex-col gap-5">
        <h2 className="font-semibold text-charcoal">Contact &amp; Ordering</h2>
        <div>
          <label className="admin-label">WhatsApp Number</label>
          <input type="text" value={settings.whatsappNumber} onChange={(e) => update("whatsappNumber", e.target.value)} className="admin-input" placeholder="+919566409117" />
        </div>
        <div>
          <label className="admin-label">Instagram URL</label>
          <input type="url" value={settings.instagramUrl} onChange={(e) => update("instagramUrl", e.target.value)} className="admin-input" />
        </div>
      </div>

      {/* ── DELIVERY ── */}
      <div className="admin-card flex flex-col gap-5">
        <h2 className="font-semibold text-charcoal">Delivery Information</h2>
        <div>
          <label className="admin-label">Delivery Info Text</label>
          <input type="text" value={settings.deliveryInfo} onChange={(e) => update("deliveryInfo", e.target.value)} className="admin-input" />
        </div>
        <div>
          <label className="admin-label">Delivery Charges Info</label>
          <input type="text" value={settings.deliveryCharge} onChange={(e) => update("deliveryCharge", e.target.value)} className="admin-input" />
        </div>
      </div>

      <button onClick={handleSave} disabled={saving} className="btn-primary gap-2 w-fit disabled:opacity-70">
        <FiSave size={16} />
        {saving ? "Saving…" : "Save Brand Settings"}
      </button>
    </div>
  );
}
