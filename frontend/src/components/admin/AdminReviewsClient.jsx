import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import LoadingSpinner from "@/components/ui/LoadingSpinner";
import StarRating from "@/components/ui/StarRating";
import { FiCheck, FiTrash2, FiStar } from "react-icons/fi";

export default function AdminReviewsClient() {
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("all");

  useEffect(() => {
    fetch("/api/reviews?all=true", { credentials: "include" })
      .then(async (r) => {
        const data = await r.json();
        if (!r.ok) throw new Error(data.error || "Failed to load");
        return data;
      })
      .then((data) => setReviews(data.reviews || []))
      .catch(() => toast.error("Failed to load reviews"))
      .finally(() => setLoading(false));
  }, []);

  const approve = async (id) => {
    try {
      const r = await fetch(`/api/reviews/${id}`, {
        method: "PUT",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ approved: true }),
      });
      if (!r.ok) throw new Error("Failed");
      setReviews((prev) =>
        prev.map((r) => (r._id === id ? { ...r, approved: true } : r))
      );
      toast.success("Review approved ✨");
    } catch {
      toast.error("Failed");
    }
  };

  const deleteReview = async (id) => {
    if (!confirm("Delete this review?")) return;
    try {
      const r = await fetch(`/api/reviews/${id}`, {
        method: "DELETE",
        credentials: "include",
      });
      if (!r.ok) throw new Error("Failed");
      setReviews((prev) => prev.filter((r) => r._id !== id));
      toast.success("Review deleted");
    } catch {
      toast.error("Failed");
    }
  };

  const filtered = reviews.filter((r) =>
    filter === "all" ? true : filter === "pending" ? !r.approved : r.approved
  );

  const pending = reviews.filter((r) => !r.approved).length;

  if (loading) return <LoadingSpinner />;

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="font-display text-3xl font-bold text-charcoal">
          Reviews
        </h1>
        <p className="text-sm text-gray-400 mt-1">
          {reviews.length} total ·{" "}
          {pending > 0 ? (
            <span className="text-blush-500 font-semibold">
              {pending} pending approval
            </span>
          ) : (
            "all approved"
          )}
        </p>
      </div>

      <div className="flex gap-2">
        {["all", "pending", "approved"].map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`px-4 py-2 rounded-full text-sm font-semibold transition-all capitalize ${
              filter === f
                ? "bg-blush-400 text-white"
                : "bg-white border border-gray-200 text-gray-500 hover:border-blush-300"
            }`}
          >
            {f} {f === "pending" && pending > 0 && `(${pending})`}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <div className="admin-card flex flex-col items-center gap-4 py-16 text-center">
          <FiStar className="text-blush-200" size={48} />
          <p className="font-display italic text-gray-400 text-lg">
            No reviews yet
          </p>
          <p className="text-sm text-gray-300">
            Customer reviews will appear here
          </p>
        </div>
      ) : (
        <div className="flex flex-col gap-3">
          {filtered.map((review) => (
            <div
              key={review._id}
              className={`admin-card ${
                !review.approved ? "border-amber-200 bg-amber-50/20" : ""
              }`}
            >
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-blush-100 flex items-center justify-center text-blush-500 font-bold flex-shrink-0">
                  {review.customerName.charAt(0).toUpperCase()}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <p className="font-semibold text-charcoal">
                      {review.customerName}
                    </p>
                    <StarRating rating={review.rating} size={14} />
                    {!review.approved && (
                      <span className="px-2 py-0.5 bg-amber-100 text-amber-700 text-xs rounded-full font-semibold">
                        Pending
                      </span>
                    )}
                    {review.approved && (
                      <span className="px-2 py-0.5 bg-green-100 text-green-700 text-xs rounded-full font-semibold">
                        Approved
                      </span>
                    )}
                    <span className="text-xs text-gray-400 ml-auto">
                      {new Date(review.createdAt).toLocaleDateString("en-IN", {
                        day: "numeric",
                        month: "short",
                        year: "numeric",
                      })}
                    </span>
                  </div>
                  <p className="text-sm text-gray-600 mt-2 bg-white rounded-xl p-3 border border-gray-100">
                    {review.comment}
                  </p>
                  <div className="flex gap-2 mt-3">
                    {!review.approved && (
                      <button
                        onClick={() => approve(review._id)}
                        className="flex items-center gap-1.5 px-3 py-1.5 bg-green-50 text-green-600 rounded-lg text-xs font-semibold hover:bg-green-100 transition-all"
                      >
                        <FiCheck size={13} /> Approve &amp; Publish
                      </button>
                    )}
                    <button
                      onClick={() => deleteReview(review._id)}
                      className="flex items-center gap-1.5 px-3 py-1.5 bg-red-50 text-red-500 rounded-lg text-xs font-semibold hover:bg-red-100 transition-all ml-auto"
                    >
                      <FiTrash2 size={13} /> Delete
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
