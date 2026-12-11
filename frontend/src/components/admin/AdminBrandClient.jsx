import { useEffect, useRef, useState } from "react";
import toast from "react-hot-toast";
import LoadingSpinner from "@/components/ui/LoadingSpinner";
import { FiUpload, FiSave } from "react-icons/fi";

export default function AdminBrandClient() {
  const [settings, setSettings] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [logoPreview, setLogoPreview] = useState(null);
  const [logoDataUrl, setLogoDataUrl] = useState(null);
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
          Manage your brand info, logo, and contact details
        </p>
      </div>

      <div className="admin-card flex flex-col gap-4">
        <h2 className="font-semibold text-charcoal">Brand Logo</h2>
        <div className="flex items-center gap-6">
          <div className="w-24 h-24 rounded-2xl bg-blush-50 border-2 border-dashed border-blush-200 flex items-center justify-center overflow-hidden">
            {logoPreview ? (
              <img
                src={logoPreview}
                alt="Logo"
                className="object-contain w-full h-full p-2"
              />
            ) : (
              <div className="text-center">
                <p className="text-xs text-blush-300 font-display italic">
                  No logo
                </p>
              </div>
            )}
          </div>
          <div className="flex flex-col gap-2">
            <button
              onClick={() => fileInputRef.current?.click()}
              className="btn-secondary gap-2 text-sm"
            >
              <FiUpload size={14} />
              {logoPreview ? "Change Logo" : "Upload Logo"}
            </button>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              className="hidden"
              onChange={handleLogoFile}
            />
            <p className="text-xs text-gray-400">
              PNG or SVG recommended. Max 2MB.
            </p>
          </div>
        </div>
      </div>

      <div className="admin-card flex flex-col gap-5">
        <h2 className="font-semibold text-charcoal">Brand Content</h2>

        <div>
          <label className="admin-label">Brand Tagline</label>
          <input
            type="text"
            value={settings.tagline}
            onChange={(e) => update("tagline", e.target.value)}
            className="admin-input"
            placeholder="Your wardrobe's new crush ;)"
          />
        </div>

        <div>
          <label className="admin-label">
            Brand Description (shown on homepage)
          </label>
          <textarea
            value={settings.description}
            onChange={(e) => update("description", e.target.value)}
            rows={3}
            className="admin-input resize-none"
          />
        </div>

        <div>
          <label className="admin-label">About Us Content</label>
          <textarea
            value={settings.aboutContent}
            onChange={(e) => update("aboutContent", e.target.value)}
            rows={5}
            className="admin-input resize-none"
            placeholder="Tell customers about your brand story..."
          />
        </div>
      </div>

      <div className="admin-card flex flex-col gap-5">
        <h2 className="font-semibold text-charcoal">Contact &amp; Ordering</h2>

        <div>
          <label className="admin-label">WhatsApp Number</label>
          <input
            type="text"
            value={settings.whatsappNumber}
            onChange={(e) => update("whatsappNumber", e.target.value)}
            className="admin-input"
            placeholder="+919566409117"
          />
        </div>

        <div>
          <label className="admin-label">Instagram URL</label>
          <input
            type="url"
            value={settings.instagramUrl}
            onChange={(e) => update("instagramUrl", e.target.value)}
            className="admin-input"
            placeholder="https://www.instagram.com/rabi._.label/"
          />
        </div>
      </div>

      <div className="admin-card flex flex-col gap-5">
        <h2 className="font-semibold text-charcoal">Delivery Information</h2>

        <div>
          <label className="admin-label">Delivery Info Text</label>
          <input
            type="text"
            value={settings.deliveryInfo}
            onChange={(e) => update("deliveryInfo", e.target.value)}
            className="admin-input"
            placeholder="Delivery Available Across India 🇮🇳"
          />
        </div>

        <div>
          <label className="admin-label">Delivery Charges Info</label>
          <input
            type="text"
            value={settings.deliveryCharge}
            onChange={(e) => update("deliveryCharge", e.target.value)}
            className="admin-input"
            placeholder="Contact us for delivery charges"
          />
        </div>
      </div>

      <button
        onClick={handleSave}
        disabled={saving}
        className="btn-primary gap-2 w-fit disabled:opacity-70"
      >
        <FiSave size={16} />
        {saving ? "Saving…" : "Save Brand Settings"}
      </button>
    </div>
  );
}
