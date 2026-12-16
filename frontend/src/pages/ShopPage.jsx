import { useEffect, useState, useCallback } from "react";
import { useSearchParams } from "react-router-dom";
import PublicLayout from "@/components/layout/PublicLayout";
import ProductCard from "@/components/shop/ProductCard";
import SectionHeader from "@/components/ui/SectionHeader";
import EmptyState from "@/components/ui/EmptyState";
import LoadingSpinner from "@/components/ui/LoadingSpinner";
import { FiSearch, FiFilter, FiX } from "react-icons/fi";

const CATEGORIES = [
  "All",
  "Crop Tops",
  "T-shirts",
  "Baby Tees",
  "Oversized",
  "Under ₹99",
  "Other",
];
const SIZES = ["XS", "S", "M", "L", "XL", "XXL", "Free Size"];
const SORT_OPTIONS = [
  { label: "Newest First", value: "newest" },
  { label: "Price: Low to High", value: "price_asc" },
  { label: "Price: High to Low", value: "price_desc" },
];

export default function ShopPage() {
  const [searchParams] = useSearchParams();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState(() => searchParams.get("search") || "");
  const [category, setCategory] = useState(() => {
    const cat = searchParams.get("category") || "All";
    return CATEGORIES.includes(cat) ? cat : "All";
  });
  const [size, setSize] = useState("");
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [sort, setSort] = useState("newest");
  const [filtersOpen, setFiltersOpen] = useState(false);

  const fetchProducts = useCallback(async () => {
    setLoading(true);
    const params = new URLSearchParams();
    if (search) params.set("search", search);

    // "Under ₹99" is a price filter, not a real category
    if (category === "Under ₹99") {
      params.set("maxPrice", "99");
    } else if (category !== "All") {
      params.set("category", category);
    }

    if (size) params.set("size", size);
    if (minPrice) params.set("minPrice", minPrice);
    if (maxPrice) params.set("maxPrice", maxPrice);
    params.set("sort", sort);

    try {
      const r = await fetch(`/api/products?${params.toString()}`);
      const data = await r.json();
      setProducts(data.products || []);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  }, [search, category, size, minPrice, maxPrice, sort]);

  useEffect(() => {
    const timer = setTimeout(fetchProducts, 300);
    return () => clearTimeout(timer);
  }, [fetchProducts]);

  const clearFilters = () => {
    setSearch("");
    setCategory("All");
    setSize("");
    setMinPrice("");
    setMaxPrice("");
    setSort("newest");
  };

  const hasFilters = category !== "All" || size || minPrice || maxPrice;

  return (
    <PublicLayout>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <SectionHeader
          eyebrow="Browse Our Collection"
          title="Shop All Styles"
          subtitle="Korean-inspired fashion for every vibe 🛍️"
        />

        <div className="flex flex-col sm:flex-row gap-3 mb-6">
          <div className="relative flex-1">
            <FiSearch
              className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
              size={18}
            />
            <input
              type="text"
              placeholder="Search products…"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-11 pr-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:border-blush-300 focus:ring-2 focus:ring-blush-100 text-sm bg-white"
            />
          </div>
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            className="px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:border-blush-300 text-sm bg-white min-w-[180px]"
          >
            {SORT_OPTIONS.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </select>
          <button
            onClick={() => setFiltersOpen(!filtersOpen)}
            className={`flex items-center gap-2 px-4 py-3 rounded-xl border text-sm font-medium transition-all ${
              hasFilters
                ? "border-blush-300 bg-blush-50 text-blush-600"
                : "border-gray-200 bg-white text-gray-600 hover:bg-blush-50 hover:border-blush-300"
            }`}
          >
            <FiFilter size={16} />
            Filters
            {hasFilters && (
              <span className="bg-blush-400 text-white text-xs rounded-full w-4 h-4 flex items-center justify-center">
                !
              </span>
            )}
          </button>
        </div>

        {filtersOpen && (
          <div className="bg-white rounded-2xl border border-blush-100 p-5 mb-6 shadow-soft">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-sm text-charcoal">Filters</h3>
              <div className="flex gap-3">
                {hasFilters && (
                  <button
                    onClick={clearFilters}
                    className="text-xs text-blush-400 hover:text-blush-600 flex items-center gap-1"
                  >
                    <FiX size={12} /> Clear all
                  </button>
                )}
                <button
                  onClick={() => setFiltersOpen(false)}
                  className="text-xs text-gray-400 hover:text-gray-600"
                >
                  Close
                </button>
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              <div>
                <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">
                  Category
                </p>
                <div className="flex flex-wrap gap-2">
                  {CATEGORIES.map((c) => (
                    <button
                      key={c}
                      onClick={() => setCategory(c)}
                      className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all ${
                        category === c
                          ? "bg-blush-400 text-white"
                          : "bg-blush-50 text-blush-500 hover:bg-blush-100"
                      }`}
                    >
                      {c}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">
                  Size
                </p>
                <div className="flex flex-wrap gap-2">
                  {SIZES.map((s) => (
                    <button
                      key={s}
                      onClick={() => setSize(size === s ? "" : s)}
                      className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all ${
                        size === s
                          ? "bg-blush-400 text-white"
                          : "bg-blush-50 text-blush-500 hover:bg-blush-100"
                      }`}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">
                  Price Range (₹)
                </p>
                <div className="flex gap-2 items-center">
                  <input
                    type="number"
                    placeholder="Min"
                    value={minPrice}
                    onChange={(e) => setMinPrice(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg border border-gray-200 focus:outline-none focus:border-blush-300 text-sm"
                  />
                  <span className="text-gray-400">–</span>
                  <input
                    type="number"
                    placeholder="Max"
                    value={maxPrice}
                    onChange={(e) => setMaxPrice(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg border border-gray-200 focus:outline-none focus:border-blush-300 text-sm"
                  />
                </div>
              </div>
            </div>
          </div>
        )}

        <div className="flex gap-2 overflow-x-auto pb-2 mb-8 scrollbar-hide">
          {CATEGORIES.map((c) => (
            <button
              key={c}
              onClick={() => setCategory(c)}
              className={`flex-shrink-0 px-4 py-2 rounded-full text-sm font-medium transition-all ${
                category === c
                  ? "bg-blush-400 text-white shadow-card"
                  : "bg-white text-gray-600 border border-gray-200 hover:border-blush-300 hover:text-blush-500"
              }`}
            >
              {c}
            </button>
          ))}
        </div>

        {loading ? (
          <LoadingSpinner />
        ) : products.length === 0 ? (
          <EmptyState
            icon="🛍️"
            title={
              search ? `No results for "${search}"` :
              category === "Under ₹99" ? "No products under ₹99 right now" :
              "New collections coming soon ♡"
            }
            description={
              search
                ? "Try a different search or browse all products."
                : category === "Under ₹99"
                ? "Check back soon for affordable styles!"
                : "Products will appear here once uploaded by the admin."
            }
          />
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
            {products.map((product) => (
              <ProductCard key={product._id || product.id} product={product} />
            ))}
          </div>
        )}

        {!loading && products.length > 0 && (
          <p className="text-center text-sm text-gray-400 mt-8">
            {products.length} product{products.length !== 1 ? "s" : ""} found
          </p>
        )}
      </div>
    </PublicLayout>
  );
}
