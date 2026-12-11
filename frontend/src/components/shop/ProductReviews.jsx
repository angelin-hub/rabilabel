import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import StarRating from "@/components/ui/StarRating";
import { FiSend, FiMessageCircle, FiChevronDown, FiChevronUp } from "react-icons/fi";

export default function ProductReviews({ productId, productName }) {
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [hoverRating, setHoverRating] = useState(0);
  const [form, setForm] = useState({ customerName: "", rating: 0, comment: "" });

  useEffect(() => {
    fetch(`/api/reviews?productId=${productId}`)
      .then((r) => r.json())
      .then((data) => setReviews(data.reviews || []))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [productId]);

  const avgRating = reviews.length
    ? reviews.reduce((s, r) => s + r.rating, 0) / reviews.length
    : 0;

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.customerName.trim()) {
      toast.error("Please enter your name");
      return;
    }
    if (form.rating === 0) {
      toast.error("Please select a star rating ⭐");
      return;
    }
    if (!form.comment.trim()) {
      toast.error("Please write a review");
      return;
    }

    setSubmitting(true);
    try {
      const r = await fetch("/api/reviews", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ productId, ...form }),
      });
      const data = await r.json();
      if (!r.ok) throw new Error(data.error);
      toast.success("Review submitted! It will appear after approval ♡");
      setForm({ customerName: "", rating: 0, comment: "" });
      setShowForm(false);
    } catch (err) {
      toast.error(`Failed: ${err.message || err}`);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="mt-14 border-t-2 border-blush-100 pt-10">
      <div className="max-w-3xl">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <div>
            <h2 className="font-display text-2xl font-bold text-charcoal">
              Customer Reviews
            </h2>
            {reviews.length > 0 ? (
              <div className="flex items-center gap-2 mt-1">
                <StarRating rating={avgRating} size={18} />
                <span className="font-bold text-charcoal">
                  {avgRating.toFixed(1)}
                </span>
                <span className="text-gray-400 text-sm">
                  ({reviews.length} review{reviews.length !== 1 ? "s" : ""})
                </span>
              </div>
            ) : (
              <p className="text-sm text-gray-400 mt-1">
                No reviews yet — be the first!
              </p>
            )}
          </div>
          <button
            onClick={() => setShowForm(!showForm)}
            className="btn-primary gap-2 text-sm py-2.5 flex-shrink-0"
          >
            <FiMessageCircle size={16} />
            {showForm ? "Cancel" : "Write a Review"}
            {showForm ? <FiChevronUp size={14} /> : <FiChevronDown size={14} />}
          </button>
        </div>

        {reviews.length > 0 && (
          <div className="bg-blush-50 rounded-2xl p-5 mb-8 flex flex-col sm:flex-row gap-5 items-center">
            <div className="text-center flex-shrink-0">
              <p className="font-display text-5xl font-bold text-charcoal">
                {avgRating.toFixed(1)}
              </p>
              <StarRating rating={avgRating} size={20} />
              <p className="text-xs text-gray-400 mt-1">
                {reviews.length} reviews
              </p>
            </div>
            <div className="flex-1 w-full flex flex-col gap-2">
              {[5, 4, 3, 2, 1].map((star) => {
                const count = reviews.filter((r) => r.rating === star).length;
                const pct = reviews.length ? (count / reviews.length) * 100 : 0;
                return (
                  <div key={star} className="flex items-center gap-2">
                    <span className="text-xs text-gray-500 w-3">{star}</span>
                    <span className="text-yellow-400 text-xs">★</span>
                    <div className="flex-1 h-2.5 bg-gray-200 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-yellow-400 rounded-full transition-all duration-500"
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                    <span className="text-xs text-gray-400 w-4">{count}</span>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {showForm && (
          <div className="bg-white border-2 border-blush-200 rounded-3xl p-6 mb-8 shadow-soft">
            <h3 className="font-display text-lg font-bold text-charcoal mb-5">
              Review {productName}
            </h3>
            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              <div>
                <label className="admin-label">Your Name *</label>
                <input
                  type="text"
                  value={form.customerName}
                  onChange={(e) =>
                    setForm({ ...form, customerName: e.target.value })
                  }
                  className="admin-input"
                  placeholder="Enter your name"
                  required
                />
              </div>

              <div>
                <label className="admin-label">Your Rating *</label>
                <div className="flex items-center gap-1 mt-1">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      onMouseEnter={() => setHoverRating(star)}
                      onMouseLeave={() => setHoverRating(0)}
                      onClick={() => setForm({ ...form, rating: star })}
                      className="text-4xl transition-transform hover:scale-125 focus:outline-none"
                    >
                      <span
                        className={
                          (hoverRating || form.rating) >= star
                            ? "text-yellow-400"
                            : "text-gray-200"
                        }
                      >
                        ★
                      </span>
                    </button>
                  ))}
                  {(form.rating > 0 || hoverRating > 0) && (
                    <span className="ml-2 text-sm text-gray-500 font-medium">
                      {
                        [
                          "",
                          "Poor 😕",
                          "Fair 🙂",
                          "Good 😊",
                          "Very Good 😍",
                          "Excellent! 🤩",
                        ][hoverRating || form.rating]
                      }
                    </span>
                  )}
                </div>
              </div>

              <div>
                <label className="admin-label">Your Review *</label>
                <textarea
                  value={form.comment}
                  onChange={(e) => setForm({ ...form, comment: e.target.value })}
                  rows={4}
                  className="admin-input resize-none"
                  placeholder="Tell others what you think — quality, fit, style, delivery..."
                  required
                />
              </div>

              <div className="flex gap-3 items-center flex-wrap">
                <button
                  type="submit"
                  disabled={submitting}
                  className="btn-primary gap-2 disabled:opacity-70"
                >
                  <FiSend size={15} />
                  {submitting ? "Submitting…" : "Submit Review"}
                </button>
                <button
                  type="button"
                  onClick={() => setShowForm(false)}
                  className="btn-secondary"
                >
                  Cancel
                </button>
              </div>
              <p className="text-xs text-gray-400">
                ✨ Reviews appear after a quick approval check by our team.
              </p>
            </form>
          </div>
        )}

        <div>
          {reviews.length > 0 && (
            <h3 className="font-semibold text-charcoal mb-4 text-base">
              All Reviews ({reviews.length})
            </h3>
          )}

          {loading ? (
            <div className="flex flex-col gap-3">
              {[1, 2, 3].map((i) => (
                <div
                  key={i}
                  className="h-28 rounded-2xl bg-blush-50 animate-pulse"
                />
              ))}
            </div>
          ) : reviews.length === 0 ? (
            <div className="text-center py-12 bg-blush-50 rounded-2xl border-2 border-dashed border-blush-100">
              <p className="text-5xl mb-3">⭐</p>
              <p className="font-display italic text-gray-400 text-lg">
                No reviews yet
              </p>
              <p className="text-sm text-gray-400 mt-1">
                Share your experience with this product!
              </p>
              <button
                onClick={() => setShowForm(true)}
                className="btn-primary mt-4 gap-2 text-sm"
              >
                <FiMessageCircle size={15} />
                Be the First to Review
              </button>
            </div>
          ) : (
            <div className="flex flex-col gap-4">
              {reviews.map((review) => (
                <div
                  key={review._id}
                  className="bg-white border border-blush-100 rounded-2xl p-5 shadow-soft hover:shadow-card transition-all"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <div className="w-11 h-11 rounded-full bg-gradient-to-br from-blush-100 to-pink-100 flex items-center justify-center text-blush-500 font-bold text-base flex-shrink-0 shadow-sm">
                        {review.customerName.charAt(0).toUpperCase()}
                      </div>
                      <div>
                        <p className="font-semibold text-charcoal text-sm">
                          {review.customerName}
                        </p>
                        <div className="flex items-center gap-2 mt-0.5">
                          <StarRating rating={review.rating} size={14} />
                          <span className="text-xs text-gray-400">
                            {
                              ["", "Poor", "Fair", "Good", "Very Good", "Excellent"][
                                review.rating
                              ]
                            }
                          </span>
                        </div>
                      </div>
                    </div>
                    <span className="text-xs text-gray-400 flex-shrink-0">
                      {new Date(review.createdAt).toLocaleDateString("en-IN", {
                        day: "numeric",
                        month: "short",
                        year: "numeric",
                      })}
                    </span>
                  </div>

                  <p className="text-sm text-gray-600 mt-3 leading-relaxed bg-gray-50 rounded-xl p-3">
                    &ldquo;{review.comment}&rdquo;
                  </p>

                  <p className="text-xs text-green-500 mt-2 flex items-center gap-1">
                    ✅ Verified Purchase
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
