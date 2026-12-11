import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import ProductEditForm from "@/components/admin/ProductEditForm";

export default function ProductEditPageClient() {
  const { id: productId } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    let active = true;
    fetch(`/api/products/${productId}`, { credentials: "include" })
      .then(async (response) => {
        if (!response.ok) throw new Error("Product not found");
        return response.json();
      })
      .then((data) => {
        if (active) setProduct(data.product);
      })
      .catch(() => {
        if (active) navigate("/admin/products", { replace: true });
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [productId, navigate]);

  if (loading) return <p className="text-gray-500">Loading product...</p>;
  if (!product) return null;
  const p = product;

  return (
    <div className="max-w-3xl">
      <h1 className="font-display text-3xl font-bold text-charcoal mb-6">
        Edit Product
      </h1>
      <ProductEditForm
        productId={p._id}
        initialData={{
          name: p.name || "",
          description: p.description || "",
          price: p.price || 0,
          category: p.category || "Crop Tops",
          sizes: Array.isArray(p.sizes) ? p.sizes : [],
          colors: Array.isArray(p.colors) ? p.colors : [],
          inStock: p.inStock ?? true,
          featured: p.featured ?? false,
          published: p.published ?? false,
          images: (p.images || []).map((img) => ({
            id: String(img._id || img.id || ""),
            url: img.url || "",
            alt: img.alt || "",
            order: img.order || 0,
            publicId: img.publicId || "",
          })),
        }}
      />
    </div>
  );
}
