import { useEffect, useRef, useState } from "react";
import toast from "react-hot-toast";
import LoadingSpinner from "@/components/ui/LoadingSpinner";
import { FiUpload, FiSave, FiPlus, FiTrash2, FiToggleLeft, FiToggleRight } from "react-icons/fi";

const DEFAULT_BANNER = {
  title: "",
  subtitle: "",
  emoji: "🎉",
  buttonText: "Shop Now",
  buttonLink: "/shop",
  bgFrom: "#fce7f3",
  bgTo: "#fdf2f8",
  textColor: "#be185d",
  active: true,
};

const FESTIVAL_PRESETS = [
  { label: "🪔 Diwali", title: "Happy Diwali Sale!", subtitle: "Light up your wardrobe ✨", emoji: "🪔", bgFrom: "#fef3c7", bgTo: "#fffbeb", textColor: "#92400e" },
  { label: "🎄 Christmas", title: "Christmas Special!", subtitle: "Gift yourself something beautiful 🎁", emoji: "🎄", bgFrom: "#dcfce7", bgTo: "#f0fdf4", textColor: "#166534" },
  { label: "🎊 New Year", title: "New Year New Looks!", subtitle: "Start 2025 in style ✨", emoji: "🎊", bgFrom: "#ede9fe", bgTo: "#f5f3ff", textColor: "#5b21b6" },
  { label: "💝 Valentine", title: "Valentine's Day Sale 💕", subtitle: "Dress up for love ♡", emoji: "💝", bgFrom: "#fce7f3", bgTo: "#fdf2f8", textColor: "#be185d" },
  { label: "🌸 Summer", title: "Summer Collection is Here!", subtitle: "Fresh styles for sunny days ☀️", emoji: "🌸", bgFrom: "#ffedd5", bgTo: "#fff7ed", textColor: "#c2410c" },
  { label: "🛍️ Sale", title: "Big Sale — Up to 50% Off!", subtitle: "Limited time only. Grab yours now!", emoji: "🛍️", bgFrom: "#fee2e2", bgTo: "#fef2f2", textColor: "#b91c1c" },
];

export default function AdminBrandClient() {
  const [settings, setSettings] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [logoPreview, setLogoPreview] = useState(null);
  const [logoDataUrl, setLogoDataUrl] = useState(null);
  const [newBanner, setNewBanner] = useState({ ...DEFAULT_BANNER });
  const [addingBanner, setAddingBanner] = useState(false);
  const [showBannerForm, setShowBannerForm] = useState(false);
  const fileInputRef = useRef(null);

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
      const url = ev.target?.result;
      setLogoPreview(url);
      setLogoDataUrl(url);
    };
    reader.readAsDataURL(file);
  };

  const handleSave = async () => {
    if (!settings) return;
    setSaving(true);
    try {
      const payload = {
        logoUrl: settings.logoUrl,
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
    if (!newBanner.title.trim()) {
      toast.error("Banner title is required");
      return;
    }
    setAddingBanner(true);
    try {
      const r = await fetch("/api/brand/banners", {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newBanner),
      });
      const data = await r.json();
      if (!r.ok) throw new Error(data.error);
      setSettings(data.settings);
      setNewBanner({ ...DEFAULT_BANNER });
      setShowBannerForm(false);
      toast.success("Banner added! 🎉");
    } catch {
      toast.error("Failed to add banner");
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
    } catch {
      toast.error("Failed to update banner");
    }
  };

  const applyPreset = (preset) => {
    setNewBanner((prev) => ({ ...prev, ...preset, buttonText: prev.buttonText || "Shop Now", buttonLink: prev.buttonLink || "/shop" }));
  };

  if (loading) return <LoadingSpinner />;
  if (!settings) return null;

  const update = (key, value) =>
    setSettings((prev) => (prev ? { ...prev, [key]: value } : prev));

  return (
    <div className="max-w-2xl flex flex-col gap-6">
      <div>
        <h1 className="font-display text-3xl font-bold text-charcoal">
          Brand Settings
        </h1>
        <p className="text-sm text-gray-400 mt-1">
          Manage your brand info, logo, banners and contact details
        </p>
      </div>

      {/* ── BANNERS ── */}
      <div className="admin-card flex flex-col gap-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="font-semibold text-charcoal">🎉 Festival Banners</h2>
            <p className="text-xs text-gray-400 mt-0.5">Shown at the top of your homepage. Rotate automatically.</p>
          </div>
          <button
            onClick={() => setShowBannerForm(!showBannerForm)}
            className="btn-primary text-xs py-1.5 px-3 gap-1"
          >
            <FiPlus size={13} />
            Add Banner
          </button>
        </div>

        {/* Existing banners */}
        {(settings.banners || []).length === 0 && !showBannerForm && (
          <p className="text-sm text-gray-400 text-center py-4">No banners yet. Add one for Diwali, Christmas, Sales, etc.!</p>
        )}

        <div className="flex flex-col gap-3">
          {(settings.banners || []).map((banner) => (
            <div
              key={banner._id}
              className="flex items-center gap-3 p-3 rounded-xl border border-gray-100"
              style={{ background: `linear-gradient(135deg, ${banner.bgFrom}55, ${banner.bgTo}55)` }}
            >
              <span className="text-2xl">{banner.emoji}</span>
              <div className="flex-1 min-w-0">
                <p className="font-semibold text-sm text-charcoal truncate">{banner.title}</p>
                {banner.subtitle && <p className="text-xs text-gray-500 truncate">{banner.subtitle}</p>}
              </div>
              <div className="flex items-center gap-2 flex-shrink-0">
                <button
                  onClick={() => handleToggleBanner(banner)}
                  className={`text-lg transition-colors ${banner.active ? "text-green-500" : "text-gray-300"}`}
                  title={banner.active ? "Active — click to hide" : "Hidden — click to show"}
                >
                  {banner.active ? <FiToggleRight size={22} /> : <FiToggleLeft size={22} />}
                </button>
                <button
                  onClick={() => handleDeleteBanner(banner._id)}
                  className="text-red-400 hover:text-red-600 transition-colors"
                >
                  <FiTrash2 size={15} />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Add banner form */}
        {showBannerForm && (
          <div className="border border-blush-100 rounded-2xl p-4 flex flex-col gap-4 bg-blush-50/30">
            <p className="font-semibold text-sm text-charcoal">New Banner</p>

            {/* Festival presets */}
            <div>
              <p className="text-xs text-gray-400 mb-2">Quick presets:</p>
              <div className="flex flex-wrap gap-2">
                {FESTIVAL_PRESETS.map((p) => (
                  <button
                    key={p.label}
                    onClick={() => applyPreset(p)}
                    className="text-xs px-2.5 py-1 rounded-full bg-white border border-gray-200 hover:border-blush-300 hover:bg-blush-50 transition-all"
                  >
                    {p.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="col-span-2">
                <label className="admin-label">Title *</label>
                <input
                  type="text"
                  value={newBanner.title}
                  onChange={(e) => setNewBanner((p) => ({ ...p, title: e.target.value }))}
                  className="admin-input"
                  placeholder="e.g. Happy Diwali! 🪔"
                />
              </div>
              <div className="col-span-2">
                <label className="admin-label">Subtitle</label>
                <input
                  type="text"
                  value={newBanner.subtitle}
                  onChange={(e) => setNewBanner((p) => ({ ...p, subtitle: e.target.value }))}
                  className="admin-input"
                  placeholder="e.g. Light up your wardrobe ✨"
                />
              </div>
              <div>
                <label className="admin-label">Emoji</label>
                <input
                  type="text"
                  value={newBanner.emoji}
                  onChange={(e) => setNewBanner((p) => ({ ...p, emoji: e.target.value }))}
                  className="admin-input"
                  placeholder="🎉"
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
                <label className="admin-label">Background From</label>
                <div className="flex gap-2 items-center">
                  <input type="color" value={newBanner.bgFrom} onChange={(e) => setNewBanner((p) => ({ ...p, bgFrom: e.target.value }))} className="w-10 h-9 rounded cursor-pointer border border-gray-200" />
                  <span className="text-xs text-gray-400">{newBanner.bgFrom}</span>
                </div>
              </div>
              <div>
                <label className="admin-label">Background To</label>
                <div className="flex gap-2 items-center">
                  <input type="color" value={newBanner.bgTo} onChange={(e) => setNewBanner((p) => ({ ...p, bgTo: e.target.value }))} className="w-10 h-9 rounded cursor-pointer border border-gray-200" />
                  <span className="text-xs text-gray-400">{newBanner.bgTo}</span>
                </div>
              </div>
              <div className="col-span-2">
                <label className="admin-label">Text Color</label>
                <div className="flex gap-2 items-center">
                  <input type="color" value={newBanner.textColor} onChange={(e) => setNewBanner((p) => ({ ...p, textColor: e.target.value }))} className="w-10 h-9 rounded cursor-pointer border border-gray-200" />
                  <span className="text-xs text-gray-400">{newBanner.textColor}</span>
                </div>
              </div>
            </div>

            {/* Live preview */}
            <div>
              <p className="text-xs text-gray-400 mb-1.5">Preview:</p>
              <div
                className="rounded-xl p-4 text-center"
                style={{ background: `linear-gradient(135deg, ${newBanner.bgFrom}, ${newBanner.bgTo})` }}
              >
                <div className="text-2xl mb-1">{newBanner.emoji}</div>
                <p className="font-bold text-sm" style={{ color: newBanner.textColor }}>{newBanner.title || "Banner Title"}</p>
                {newBanner.subtitle && <p className="text-xs opacity-80 mt-0.5" style={{ color: newBanner.textColor }}>{newBanner.subtitle}</p>}
                {newBanner.buttonText && (
                  <span className="inline-block mt-2 px-4 py-1 rounded-full text-xs font-bold" style={{ backgroundColor: newBanner.textColor, color: newBanner.bgFrom }}>
                    {newBanner.buttonText}
                  </span>
                )}
              </div>
            </div>

            <div className="flex gap-2">
              <button onClick={handleAddBanner} disabled={addingBanner} className="btn-primary text-sm gap-1.5 flex-1">
                <FiPlus size={14} />
                {addingBanner ? "Adding…" : "Add Banner"}
              </button>
              <button onClick={() => { setShowBannerForm(false); setNewBanner({ ...DEFAULT_BANNER }); }} className="btn-secondary text-sm flex-1">
                Cancel
              </button>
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
              <div className="text-center">
                <p className="text-xs text-blush-300 font-display italic">No logo</p>
              </div>
            )}
          </div>
          <div className="flex flex-col gap-2">
            <button onClick={() => fileInputRef.current?.click()} className="btn-secondary gap-2 text-sm">
              <FiUpload size={14} />
              {logoPreview ? "Change Logo" : "Upload Logo"}
            </button>
            <input ref={fileInputRef} type="file" accept="image/*" className="hidden" onChange={handleLogoFile} />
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
          <label className="admin-label">Brand Description (shown on homepage)</label>
          <textarea value={settings.description} onChange={(e) => update("description", e.target.value)} rows={3} className="admin-input resize-none" />
        </div>
        <div>
          <label className="admin-label">About Us Content</label>
          <textarea value={settings.aboutContent} onChange={(e) => update("aboutContent", e.target.value)} rows={5} className="admin-input resize-none" placeholder="Tell customers about your brand story..." />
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
          <input type="url" value={settings.instagramUrl} onChange={(e) => update("instagramUrl", e.target.value)} className="admin-input" placeholder="https://www.instagram.com/rabi._.label/" />
        </div>
      </div>

      {/* ── DELIVERY ── */}
      <div className="admin-card flex flex-col gap-5">
        <h2 className="font-semibold text-charcoal">Delivery Information</h2>
        <div>
          <label className="admin-label">Delivery Info Text</label>
          <input type="text" value={settings.deliveryInfo} onChange={(e) => update("deliveryInfo", e.target.value)} className="admin-input" placeholder="Delivery Available Across India 🇮🇳" />
        </div>
        <div>
          <label className="admin-label">Delivery Charges Info</label>
          <input type="text" value={settings.deliveryCharge} onChange={(e) => update("deliveryCharge", e.target.value)} className="admin-input" placeholder="Contact us for delivery charges" />
        </div>
      </div>

      <button onClick={handleSave} disabled={saving} className="btn-primary gap-2 w-fit disabled:opacity-70">
        <FiSave size={16} />
        {saving ? "Saving…" : "Save Brand Settings"}
      </button>
    </div>
  );
}
