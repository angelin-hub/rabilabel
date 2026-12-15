import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import SectionHeader from "@/components/ui/SectionHeader";
import ProductCard from "@/components/shop/ProductCard";
import EmptyState from "@/components/ui/EmptyState";
import LoadingSpinner from "@/components/ui/LoadingSpinner";
import { FiArrowRight } from "react-icons/fi";

export default function FeaturedProducts() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/products?featured=true&limit=4")
      .then((r) => r.json())
      .then((data) => setProducts(data.products || []))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  return (
    <section className="py-16 px-4 max-w-7xl mx-auto">
      <SectionHeader
        eyebrow="Handpicked For You"
        title="Featured Collection"
        subtitle="Our most loved pieces – carefully curated for your wardrobe ♡"
      />

      {loading ? (
        <LoadingSpinner />
      ) : products.length === 0 ? (
        <EmptyState
          icon="🛍️"
          title="New collections coming soon ♡"
          description="Our featured pieces will appear here once uploaded."
        />
      ) : (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
            {products.map((product) => (
              <ProductCard key={product._id || product.id} product={product} />
            ))}
          </div>
          <div className="flex justify-center mt-10">
            <Link to="/shop" className="btn-secondary gap-2">
              View All Products
              <FiArrowRight size={16} />
            </Link>
          </div>
        </>
      )}
    </section>
  );
}
