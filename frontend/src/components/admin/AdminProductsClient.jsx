import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { formatPrice, parseJsonArray } from "@/lib/utils";
import Badge from "@/components/ui/Badge";
import LoadingSpinner from "@/components/ui/LoadingSpinner";
import toast from "react-hot-toast";
import {
  FiPlus,
  FiEdit2,
  FiTrash2,
  FiEye,
  FiEyeOff,
  FiShoppingBag,
} from "react-icons/fi";

function getProductId(product) {
  return String(product._id || product.id || "");
}

export default function AdminProductsClient() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchProducts = async () => {
    setLoading(true);
    try {
      const r = await fetch("/api/admin/products", {
        cache: "no-store",
        credentials: "include",
      });
      if (!r.ok) {
        const err = await r.json();
        throw new Error(err.error || `HTTP ${r.status}`);
      }
      const data = await r.json();
      setProducts(data.products || []);
    } catch (err) {
      console.error("Fetch products error:", err);
      toast.error(`Failed to load products: ${err.message || err}`);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const togglePublish = async (product) => {
    const id = getProductId(product);
    try {
      const r = await fetch(`/api/products/${id}`, {
        method: "PUT",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ published: !product.published }),
      });
      if (!r.ok) throw new Error("Failed");
      toast.success(
        product.published ? "Hidden from website" : "Now visible on website ✨"
      );
      fetchProducts();
    } catch {
      toast.error("Failed to update product");
    }
  };

  const publishAll = async () => {
    try {
      const r = await fetch("/api/admin/products", {
        method: "PUT",
        credentials: "include",
      });
      if (!r.ok) throw new Error("Failed");
      toast.success("All products published and visible on website ✨");
      fetchProducts();
    } catch {
      toast.error("Failed");
    }
  };

  const deleteProduct = async (product) => {
    const id = getProductId(product);
    if (!confirm(`Delete "${product.name}"? This cannot be undone.`)) return;
    try {
      const r = await fetch(`/api/products/${id}`, {
        method: "DELETE",
        credentials: "include",
      });
      if (!r.ok) throw new Error("Failed");
      toast.success("Product deleted");
      setProducts((prev) => prev.filter((p) => getProductId(p) !== id));
    } catch {
      toast.error("Failed to delete product");
    }
  };

  if (loading) return <LoadingSpinner />;

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div>
          <h1 className="font-display text-3xl font-bold text-charcoal">
            Products
          </h1>
          <p className="text-sm text-gray-400 mt-1">
            {products.length} total ·{" "}
            <span className="text-green-600 font-semibold">
              {products.filter((p) => p.published).length} visible on website
            </span>
            {products.filter((p) => !p.published).length > 0 && (
              <span className="text-amber-500 font-semibold ml-1">
                · {products.filter((p) => !p.published).length} hidden
              </span>
            )}
          </p>
        </div>
        <div className="flex gap-2 flex-wrap">
          {products.some((p) => !p.published) && (
            <button
              onClick={publishAll}
              className="admin-btn bg-green-50 text-green-600 hover:bg-green-100 border border-green-200 text-sm px-4"
            >
              ✅ Publish All Products
            </button>
          )}
          <Link to="/admin/products/new" className="btn-primary gap-2">
            <FiPlus size={18} />
            Add Product
          </Link>
        </div>
      </div>

      {products.length === 0 ? (
        <div className="admin-card flex flex-col items-center gap-4 py-16 text-center">
          <FiShoppingBag className="text-blush-200" size={48} />
          <p className="font-display italic text-gray-400 text-lg">
            No products yet
          </p>
          <p className="text-sm text-gray-300">
            Add your first product to get started!
          </p>
          <Link to="/admin/products/new" className="btn-primary gap-2">
            <FiPlus size={16} />
            Add First Product
          </Link>
        </div>
      ) : (
        <div className="admin-card overflow-hidden p-0">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-gray-50 border-b border-gray-100">
                  <th className="text-left px-4 py-3 font-semibold text-gray-600 whitespace-nowrap">
                    Product
                  </th>
                  <th className="text-left px-4 py-3 font-semibold text-gray-600">
                    Price
                  </th>
                  <th className="text-left px-4 py-3 font-semibold text-gray-600 hidden sm:table-cell">
                    Category
                  </th>
                  <th className="text-left px-4 py-3 font-semibold text-gray-600 hidden md:table-cell">
                    Sizes
                  </th>
                  <th className="text-left px-4 py-3 font-semibold text-gray-600">
                    Status
                  </th>
                  <th className="text-right px-4 py-3 font-semibold text-gray-600">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {products.map((product) => {
                  const id = getProductId(product);
                  const sizes = parseJsonArray(product.sizes);
                  return (
                    <tr key={id} className="hover:bg-gray-50 transition-colors">
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-3">
                          <div className="w-12 h-14 rounded-xl overflow-hidden bg-blush-50 flex-shrink-0">
                            {product.images?.[0] ? (
                              <img
                                src={product.images[0].url}
                                alt={product.name}
                                className="w-full h-full object-cover"
                              />
                            ) : (
                              <div className="w-full h-full flex items-center justify-center text-blush-200">
                                <FiShoppingBag size={16} />
                              </div>
                            )}
                          </div>
                          <div>
                            <p className="font-semibold text-charcoal line-clamp-1">
                              {product.name}
                            </p>
                            <div className="flex gap-1 mt-0.5 flex-wrap">
                              {product.featured && (
                                <Badge variant="blush">✨ Featured</Badge>
                              )}
                              {!product.inStock && (
                                <Badge variant="danger">Out of Stock</Badge>
                              )}
                            </div>
                          </div>
                        </div>
                      </td>

                      <td className="px-4 py-3 font-bold text-blush-500">
                        {formatPrice(product.price)}
                      </td>

                      <td className="px-4 py-3 text-gray-500 hidden sm:table-cell capitalize">
                        {product.category}
                      </td>

                      <td className="px-4 py-3 hidden md:table-cell">
                        <div className="flex gap-1 flex-wrap max-w-[150px]">
                          {sizes.slice(0, 3).map((s) => (
                            <span
                              key={s}
                              className="text-xs px-1.5 py-0.5 bg-blush-50 text-blush-400 rounded"
                            >
                              {s}
                            </span>
                          ))}
                          {sizes.length > 3 && (
                            <span className="text-xs text-gray-400">
                              +{sizes.length - 3}
                            </span>
                          )}
                        </div>
                      </td>

                      <td className="px-4 py-3">
                        <button
                          onClick={() => togglePublish(product)}
                          className={`px-3 py-1.5 rounded-full text-xs font-bold transition-all border ${
                            product.published
                              ? "bg-green-100 text-green-700 border-green-200 hover:bg-green-200"
                              : "bg-amber-100 text-amber-700 border-amber-200 hover:bg-amber-200"
                          }`}
                          title="Click to toggle visibility"
                        >
                          {product.published ? "✅ Published" : "⚠️ Hidden"}
                        </button>
                      </td>

                      <td className="px-4 py-3">
                        <div className="flex items-center justify-end gap-1">
                          <button
                            onClick={() => togglePublish(product)}
                            title={product.published ? "Unpublish" : "Publish"}
                            className="p-2 rounded-lg hover:bg-gray-100 text-gray-400 hover:text-gray-600 transition-all"
                          >
                            {product.published ? (
                              <FiEyeOff size={15} />
                            ) : (
                              <FiEye size={15} />
                            )}
                          </button>
                          <Link
                            to={`/admin/products/${id}`}
                            className="p-2 rounded-lg hover:bg-blush-50 text-gray-400 hover:text-blush-500 transition-all"
                            title="Edit"
                          >
                            <FiEdit2 size={15} />
                          </Link>
                          <button
                            onClick={() => deleteProduct(product)}
                            className="p-2 rounded-lg hover:bg-red-50 text-gray-400 hover:text-red-500 transition-all"
                            title="Delete"
                          >
                            <FiTrash2 size={15} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
