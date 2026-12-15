import { useState } from "react";
import toast from "react-hot-toast";
import { FiBell, FiSend } from "react-icons/fi";

const QUICK_TEMPLATES = [
  {
    label: "🆕 New Collection",
    title: "New Collection Just Dropped! 🛍️",
    message: "Fresh styles are live on RABI'S LABEL. Shop the new collection now!",
    url: "https://rabislabel.netlify.app/shop",
  },
  {
    label: "🎉 Sale",
    title: "Big Sale at RABI'S LABEL! 🎉",
    message: "Limited time offer — grab your favourites before they're gone!",
    url: "https://rabislabel.netlify.app/shop",
  },
  {
    label: "🪔 Festival",
    title: "Festival Special Collection ✨",
    message: "Dress up for the festivities! Check out our latest festive styles.",
    url: "https://rabislabel.netlify.app/shop",
  },
  {
    label: "💝 Valentine",
    title: "Valentine's Day Special 💕",
    message: "Gift yourself something beautiful this Valentine's Day ♡",
    url: "https://rabislabel.netlify.app/shop",
  },
];

export default function AdminNotificationsClient() {
  const [form, setForm] = useState({
    title: "",
    message: "",
    url: "https://rabislabel.netlify.app/shop",
  });
  const [sending, setSending] = useState(false);
  const [lastResult, setLastResult] = useState(null);

  const update = (k, v) => setForm((p) => ({ ...p, [k]: v }));

  const applyTemplate = (t) => {
    setForm({ title: t.title, message: t.message, url: t.url });
  };

  const handleSend = async () => {
    if (!form.title.trim()) { toast.error("Title is required"); return; }
    if (!form.message.trim()) { toast.error("Message is required"); return; }

    setSending(true);
    setLastResult(null);
    try {
      const r = await fetch("/api/notifications/send", {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await r.json();
      if (!r.ok) throw new Error(data.error || "Failed to send");
      setLastResult({ success: true, recipients: data.recipients });
      toast.success(`Notification sent to ${data.recipients} subscribers! 🔔`);
    } catch (err) {
      toast.error(err.message || "Failed to send notification");
      setLastResult({ success: false, error: err.message });
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="max-w-2xl flex flex-col gap-6">
      <div>
        <h1 className="font-display text-3xl font-bold text-charcoal flex items-center gap-2">
          <FiBell className="text-blush-400" /> Push Notifications
        </h1>
        <p className="text-sm text-gray-400 mt-1">
          Send instant notifications to all subscribers about new collections, sales & more.
        </p>
      </div>

      {/* Quick templates */}
      <div className="admin-card flex flex-col gap-3">
        <h2 className="font-semibold text-charcoal text-sm">Quick Templates</h2>
        <div className="grid grid-cols-2 gap-2">
          {QUICK_TEMPLATES.map((t) => (
            <button
              key={t.label}
              onClick={() => applyTemplate(t)}
              className="text-left px-3 py-2.5 rounded-xl border border-gray-200 hover:border-blush-300 hover:bg-blush-50 transition-all text-xs font-medium text-charcoal"
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      {/* Compose */}
      <div className="admin-card flex flex-col gap-4">
        <h2 className="font-semibold text-charcoal text-sm">Compose Notification</h2>

        <div>
          <label className="admin-label">Title *</label>
          <input
            type="text"
            value={form.title}
            onChange={(e) => update("title", e.target.value)}
            className="admin-input"
            placeholder="e.g. New Collection Just Dropped! 🛍️"
            maxLength={100}
          />
          <p className="text-xs text-gray-400 mt-1">{form.title.length}/100</p>
        </div>

        <div>
          <label className="admin-label">Message *</label>
          <textarea
            value={form.message}
            onChange={(e) => update("message", e.target.value)}
            className="admin-input resize-none"
            rows={3}
            placeholder="e.g. Fresh styles are live. Shop now!"
            maxLength={200}
          />
          <p className="text-xs text-gray-400 mt-1">{form.message.length}/200</p>
        </div>

        <div>
          <label className="admin-label">Link (when tapped)</label>
          <input
            type="url"
            value={form.url}
            onChange={(e) => update("url", e.target.value)}
            className="admin-input"
            placeholder="https://rabislabel.netlify.app/shop"
          />
        </div>

        {/* Preview */}
        <div className="bg-gray-50 rounded-2xl p-4">
          <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">Preview</p>
          <div className="bg-white rounded-xl p-3 border border-gray-100 flex gap-3 items-start shadow-sm">
            <div className="w-10 h-10 bg-blush-100 rounded-lg flex items-center justify-center flex-shrink-0">
              <FiBell size={18} className="text-blush-500" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="font-semibold text-sm text-charcoal truncate">{form.title || "Notification Title"}</p>
              <p className="text-xs text-gray-500 mt-0.5 line-clamp-2">{form.message || "Notification message will appear here..."}</p>
            </div>
          </div>
        </div>

        <button
          onClick={handleSend}
          disabled={sending}
          className="btn-primary gap-2 w-fit disabled:opacity-70"
        >
          <FiSend size={15} />
          {sending ? "Sending…" : "Send to All Subscribers"}
        </button>

        {lastResult && (
          <div className={`rounded-xl p-3 text-sm ${lastResult.success ? "bg-green-50 text-green-700" : "bg-red-50 text-red-600"}`}>
            {lastResult.success
              ? `✅ Sent successfully to ${lastResult.recipients} subscriber${lastResult.recipients !== 1 ? "s" : ""}!`
              : `❌ Error: ${lastResult.error}`}
          </div>
        )}
      </div>
    </div>
  );
}
