import { useState } from "react";
import PublicLayout from "@/components/layout/PublicLayout";
import SectionHeader from "@/components/ui/SectionHeader";
import { FiInstagram, FiMapPin, FiSend } from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";
import toast from "react-hot-toast";

export default function ContactPage() {
  const [form, setForm] = useState({ name: "", phone: "", message: "" });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.message) {
      toast.error("Please fill in your name and message.");
      return;
    }
    setLoading(true);
    try {
      const r = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (r.ok) {
        toast.success("Message sent! We'll get back to you soon ♡");
        setForm({ name: "", phone: "", message: "" });
      } else {
        toast.error("Something went wrong. Please try WhatsApp instead.");
      }
    } catch {
      toast.error("Something went wrong. Please try WhatsApp instead.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <PublicLayout>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <SectionHeader
          eyebrow="Get In Touch"
          title="Contact Us ♡"
          subtitle="We'd love to hear from you! Order, enquire, or just say hi 🛍️"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          <div className="flex flex-col gap-4">
            <a
              href="https://wa.me/919566409117"
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-5 p-6 bg-green-50 rounded-2xl border border-green-200 hover:bg-green-100 transition-all group"
            >
              <div className="w-14 h-14 rounded-full bg-green-500 flex items-center justify-center shadow-soft group-hover:scale-105 transition-transform">
                <FaWhatsapp className="text-white" size={28} />
              </div>
              <div>
                <p className="font-bold text-green-700">WhatsApp Order</p>
                <p className="text-green-600 font-medium">+91 95664 09117</p>
                <p className="text-xs text-green-500 mt-0.5">
                  Tap to open WhatsApp chat
                </p>
              </div>
            </a>

            <a
              href="https://www.instagram.com/rabi._.label/"
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-5 p-6 bg-blush-50 rounded-2xl border border-blush-200 hover:bg-blush-100 transition-all group"
            >
              <div className="w-14 h-14 rounded-full bg-gradient-to-br from-pink-400 to-blush-500 flex items-center justify-center shadow-soft group-hover:scale-105 transition-transform">
                <FiInstagram className="text-white" size={28} />
              </div>
              <div>
                <p className="font-bold text-blush-700">Instagram DM</p>
                <p className="text-blush-600 font-medium">@rabi._.label</p>
                <p className="text-xs text-blush-400 mt-0.5">
                  Tap to open Instagram
                </p>
              </div>
            </a>

            <div className="flex items-center gap-5 p-6 bg-white rounded-2xl border border-blush-100 shadow-soft">
              <div className="w-14 h-14 rounded-full bg-blush-50 flex items-center justify-center">
                <FiMapPin className="text-blush-400" size={24} />
              </div>
              <div>
                <p className="font-bold text-charcoal">Delivery</p>
                <p className="text-gray-500 font-medium">
                  Delivery Available Across India 🇮🇳
                </p>
                <p className="text-xs text-gray-400 mt-0.5">
                  Contact us for delivery charges
                </p>
              </div>
            </div>

            <div className="bg-blush-50 rounded-2xl p-5">
              <h3 className="font-bold text-charcoal text-sm mb-3">
                How to Order
              </h3>
              <ol className="flex flex-col gap-2 text-sm text-gray-500">
                {[
                  "Browse our shop and pick your favourite style",
                  'Click "Order via WhatsApp" or "Instagram DM"',
                  "Tell us the product name, size & colour",
                  "We'll confirm availability and share payment details",
                  "Get your order delivered anywhere in India ✨",
                ].map((step, i) => (
                  <li key={i} className="flex gap-3">
                    <span className="flex-shrink-0 w-5 h-5 rounded-full bg-blush-300 text-white text-xs flex items-center justify-center font-bold">
                      {i + 1}
                    </span>
                    {step}
                  </li>
                ))}
              </ol>
            </div>
          </div>

          <div className="bg-white rounded-3xl shadow-soft border border-blush-100 p-8">
            <h3 className="font-display text-xl font-bold text-charcoal mb-6">
              Send a Message
            </h3>
            <form onSubmit={handleSubmit} className="flex flex-col gap-5">
              <div>
                <label className="admin-label">Your Name *</label>
                <input
                  type="text"
                  placeholder="Enter your name"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="admin-input"
                  required
                />
              </div>
              <div>
                <label className="admin-label">Phone / WhatsApp</label>
                <input
                  type="tel"
                  placeholder="+91 XXXXX XXXXX"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  className="admin-input"
                />
              </div>
              <div>
                <label className="admin-label">Message *</label>
                <textarea
                  placeholder="Tell us what you're looking for, or ask a question…"
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  rows={5}
                  className="admin-input resize-none"
                  required
                />
              </div>
              <button
                type="submit"
                disabled={loading}
                className="btn-primary w-full justify-center py-3.5 disabled:opacity-70"
              >
                {loading ? (
                  <>Sending…</>
                ) : (
                  <>
                    <FiSend size={16} />
                    Send Message
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </PublicLayout>
  );
}
