import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import SectionHeader from "@/components/ui/SectionHeader";
import ProductCard from "@/components/shop/ProductCard";
import EmptyState from "@/components/ui/EmptyState";
import LoadingSpinner from "@/components/ui/LoadingSpinner";
import { FiArrowRight } from "react-icons/fi";

export default function NewArrivals() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/products?limit=4&sort=newest")
      .then((r) => r.json())
      .then((data) => setProducts(data.products || []))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  return (
    <section className="py-16 px-4 max-w-7xl mx-auto bg-gradient-to-b from-blush-50/50 to-transparent rounded-3xl">
      <SectionHeader
        eyebrow="Just Dropped"
        title="New Arrivals ✨"
        subtitle="Fresh styles just added – be the first to grab them!"
      />

      {loading ? (
        <LoadingSpinner />
      ) : products.length === 0 ? (
        <EmptyState
          icon="🌸"
          title="New arrivals coming soon ♡"
          description="Our newest styles will appear here once uploaded."
        />
      ) : (
        <>
          <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
            {products.map((product) => (
              <ProductCard key={product._id || product.id} product={product} />
            ))}
          </div>
          <div className="flex justify-center mt-10">
            <Link to="/shop" className="btn-primary gap-2">
              Shop All New Arrivals
              <FiArrowRight size={16} />
            </Link>
          </div>
        </>
      )}
    </section>
  );
}
