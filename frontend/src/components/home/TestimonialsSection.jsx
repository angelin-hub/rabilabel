import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import SectionHeader from "@/components/ui/SectionHeader";
import StarRating from "@/components/ui/StarRating";

export default function TestimonialsSection() {
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/reviews")
      .then((r) => r.json())
      .then((data) => setReviews(data.reviews || []))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  if (!loading && reviews.length === 0) return null;

  return (
    <section className="py-16 px-4 bg-gradient-to-b from-blush-50/50 to-transparent">
      <div className="max-w-7xl mx-auto">
        <SectionHeader
          eyebrow="Happy Customers"
          title="What They're Saying ♡"
          subtitle="Real reviews from real girls who love RABI'S LABEL ✨"
        />

        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {[1, 2, 3].map((i) => (
              <div
                key={i}
                className="h-40 rounded-2xl bg-blush-100 animate-pulse"
              />
            ))}
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {reviews.map((review) => (
                <div
                  key={review._id}
                  className="bg-white rounded-2xl p-6 shadow-card hover:shadow-card-hover transition-all duration-300 hover:-translate-y-1 flex flex-col gap-3 border border-blush-50"
                >
                  <StarRating rating={review.rating} size={18} />

                  <p className="text-gray-600 text-sm leading-relaxed flex-1">
                    &ldquo;{review.comment}&rdquo;
                  </p>

                  <div className="flex items-center gap-3 pt-2 border-t border-blush-50">
                    <div className="w-9 h-9 rounded-full bg-blush-100 flex items-center justify-center text-blush-500 font-bold text-sm flex-shrink-0">
                      {review.customerName.charAt(0).toUpperCase()}
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-charcoal">
                        {review.customerName}
                      </p>
                      <p className="text-xs text-gray-400">
                        {new Date(review.createdAt).toLocaleDateString("en-IN", {
                          day: "numeric",
                          month: "short",
                          year: "numeric",
                        })}
                      </p>
                    </div>
                    <Link
                      to={`/shop/${review.productId}`}
                      className="ml-auto text-xs text-blush-400 hover:text-blush-600 hover:underline"
                    >
                      View Product →
                    </Link>
                  </div>
                </div>
              ))}
            </div>

            {reviews.length > 0 && (
              <div className="mt-8 text-center flex flex-col items-center gap-2">
                <div className="flex items-center gap-2">
                  <StarRating
                    rating={
                      reviews.reduce((s, r) => s + r.rating, 0) / reviews.length
                    }
                    size={24}
                  />
                  <span className="font-bold text-charcoal text-lg">
                    {(
                      reviews.reduce((s, r) => s + r.rating, 0) / reviews.length
                    ).toFixed(1)}
                  </span>
                  <span className="text-gray-400 text-sm">
                    out of 5 · {reviews.length} review
                    {reviews.length !== 1 ? "s" : ""}
                  </span>
                </div>
                <Link to="/shop" className="btn-secondary mt-2 text-sm gap-2">
                  Shop Now &amp; Join Our Happy Customers ✨
                </Link>
              </div>
            )}
          </>
        )}
      </div>
    </section>
  );
}
