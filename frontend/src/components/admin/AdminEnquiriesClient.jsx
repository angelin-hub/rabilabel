import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import LoadingSpinner from "@/components/ui/LoadingSpinner";
import { FiMessageSquare, FiTrash2, FiCheck } from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";

function getEnquiryId(enquiry) {
  return String(enquiry._id || enquiry.id || "");
}

export default function AdminEnquiriesClient() {
  const [enquiries, setEnquiries] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/enquiries", { credentials: "include" })
      .then(async (r) => {
        const data = await r.json();
        if (!r.ok) throw new Error(data.error || "Failed to load");
        return data;
      })
      .then((data) => setEnquiries(data.enquiries || []))
      .catch(() => toast.error("Failed to load enquiries"))
      .finally(() => setLoading(false));
  }, []);

  const markRead = async (id) => {
    try {
      const r = await fetch(`/api/enquiries/${id}`, {
        method: "PUT",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ read: true }),
      });
      if (!r.ok) throw new Error("Failed");
      setEnquiries((prev) =>
        prev.map((e) => (getEnquiryId(e) === id ? { ...e, read: true } : e))
      );
    } catch {
      toast.error("Failed to update");
    }
  };

  const deleteEnquiry = async (id) => {
    if (!confirm("Delete this enquiry?")) return;
    try {
      const r = await fetch(`/api/enquiries/${id}`, {
        method: "DELETE",
        credentials: "include",
      });
      if (!r.ok) throw new Error("Failed");
      setEnquiries((prev) => prev.filter((e) => getEnquiryId(e) !== id));
      toast.success("Deleted");
    } catch {
      toast.error("Failed to delete");
    }
  };

  if (loading) return <LoadingSpinner />;

  const unread = enquiries.filter((e) => !e.read).length;

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="font-display text-3xl font-bold text-charcoal">
          Enquiries
        </h1>
        <p className="text-sm text-gray-400 mt-1">
          {enquiries.length} total ·{" "}
          {unread > 0 ? (
            <span className="text-blush-500 font-semibold">
              {unread} unread
            </span>
          ) : (
            "all read"
          )}
        </p>
      </div>

      {enquiries.length === 0 ? (
        <div className="admin-card flex flex-col items-center gap-4 py-16 text-center">
          <FiMessageSquare className="text-blush-200" size={48} />
          <p className="font-display italic text-gray-400 text-lg">
            No enquiries yet
          </p>
          <p className="text-sm text-gray-300">
            Customer messages from the contact form appear here
          </p>
        </div>
      ) : (
        <div className="flex flex-col gap-3">
          {enquiries.map((enquiry) => {
            const enquiryId = getEnquiryId(enquiry);
            return (
              <div
                key={enquiryId}
                className={`admin-card ${
                  !enquiry.read ? "border-blush-200 bg-blush-50/30" : ""
                }`}
              >
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-blush-100 flex items-center justify-center text-blush-500 font-bold flex-shrink-0">
                    {enquiry.name.charAt(0).toUpperCase()}
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <p className="font-semibold text-charcoal">
                        {enquiry.name}
                      </p>
                      {!enquiry.read && (
                        <span className="px-2 py-0.5 bg-blush-400 text-white text-xs rounded-full font-semibold">
                          New
                        </span>
                      )}
                      <span className="text-xs text-gray-400 ml-auto">
                        {new Date(enquiry.createdAt).toLocaleDateString(
                          "en-IN",
                          {
                            day: "numeric",
                            month: "short",
                            year: "numeric",
                            hour: "2-digit",
                            minute: "2-digit",
                          }
                        )}
                      </span>
                    </div>
                    {enquiry.phone && (
                      <p className="text-sm text-gray-500 mt-0.5">
                        📞 {enquiry.phone}
                      </p>
                    )}
                    <p className="text-sm text-gray-600 mt-2 bg-white rounded-xl p-3 border border-gray-100">
                      {enquiry.message}
                    </p>

                    <div className="flex gap-2 mt-3 flex-wrap">
                      {enquiry.phone && (
                        <a
                          href={`https://wa.me/${enquiry.phone.replace(
                            /\D/g,
                            ""
                          )}?text=${encodeURIComponent(
                            `Hi ${enquiry.name}! Thanks for reaching out to RABI'S LABEL ♡`
                          )}`}
                          target="_blank"
                          rel="noreferrer"
                          className="flex items-center gap-1.5 px-3 py-1.5 bg-green-50 text-green-600 rounded-lg text-xs font-semibold hover:bg-green-100 transition-all"
                        >
                          <FaWhatsapp size={14} /> Reply on WhatsApp
                        </a>
                      )}
                      {!enquiry.read && (
                        <button
                          onClick={() => markRead(enquiryId)}
                          className="flex items-center gap-1.5 px-3 py-1.5 bg-blush-50 text-blush-600 rounded-lg text-xs font-semibold hover:bg-blush-100 transition-all"
                        >
                          <FiCheck size={14} /> Mark as Read
                        </button>
                      )}
                      <button
                        onClick={() => deleteEnquiry(enquiryId)}
                        className="flex items-center gap-1.5 px-3 py-1.5 bg-red-50 text-red-500 rounded-lg text-xs font-semibold hover:bg-red-100 transition-all ml-auto"
                      >
                        <FiTrash2 size={14} /> Delete
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
