import { useEffect, useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import PublicLayout from "@/components/layout/PublicLayout";
import LoadingSpinner from "@/components/ui/LoadingSpinner";
import ProductReviews from "@/components/shop/ProductReviews";
import { formatPrice, buildWhatsAppUrl, buildInstagramDMUrl, getProductCode } from "@/lib/utils";
import { FaWhatsapp } from "react-icons/fa";
import {
  FiInstagram,
  FiArrowLeft,
  FiShoppingBag,
  FiShoppingCart,
  FiChevronLeft,
  FiChevronRight,
} from "react-icons/fi";
import { useCart } from "@/context/CartContext";
import toast from "react-hot-toast";

export default function ProductDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);
  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedSize, setSelectedSize] = useState("");
  const [selectedColor, setSelectedColor] = useState("");

  useEffect(() => {
    if (!id) return;
    setLoading(true);
    fetch(`/api/products/${id}`)
      .then((r) => {
        if (!r.ok) {
          setNotFound(true);
          return null;
        }
        return r.json();
      })
      .then((data) => {
        if (data?.product) {
          const p = data.product;
          if (typeof p.sizes === "string") {
            try {
              p.sizes = JSON.parse(p.sizes);
            } catch {
              p.sizes = [];
            }
          }
          if (typeof p.colors === "string") {
            try {
              p.colors = JSON.parse(p.colors);
            } catch {
              p.colors = [];
            }
          }
          setProduct(p);
        }
      })
      .catch(() => setNotFound(true))
      .finally(() => setLoading(false));
  }, [id]);

  const prevImage = () =>
    setSelectedImage(
      (i) =>
        (i - 1 + (product?.images.length || 1)) % (product?.images.length || 1)
    );
  const nextImage = () =>
    setSelectedImage((i) => (i + 1) % (product?.images.length || 1));

  if (loading) {
    return (
      <PublicLayout>
        <div className="min-h-screen flex items-center justify-center">
          <LoadingSpinner />
        </div>
      </PublicLayout>
    );
  }

  if (notFound || !product) {
    return (
      <PublicLayout>
        <div className="max-w-2xl mx-auto px-4 py-32 text-center">
          <div className="text-7xl mb-6">🛍️</div>
          <h1 className="font-display text-3xl font-bold text-charcoal mb-3">
            Product Not Found
          </h1>
          <p className="text-gray-400 mb-8">
            This product may no longer be available.
          </p>
          <Link to="/shop" className="btn-primary gap-2">
            <FiShoppingBag size={18} />
            Browse All Products
          </Link>
        </div>
      </PublicLayout>
    );
  }

  const whatsappUrl = buildWhatsAppUrl(
    "+919566409117",
    product.name,
    product.price,
    selectedSize,
    selectedColor,
    product._id,
    product.code
  );
  const instagramDMUrl = buildInstagramDMUrl("rabi._.label");
  const productCode = product.code || getProductCode(product._id);
  const hasImages = product.images && product.images.length > 0;

  const { addItem } = useCart();
  const handleAddToCart = () => {
    if (!product.inStock) return;
    addItem(product, selectedSize, selectedColor);
    toast.success(`Added to cart! 🛒`, { icon: "🛍️" });
  };

  return (
    <PublicLayout>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-sm text-gray-500 hover:text-blush-500 mb-8 transition-colors group"
        >
          <FiArrowLeft
            size={16}
            className="group-hover:-translate-x-1 transition-transform"
          />{" "}
          Back to Shop
        </button>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-14">
          <div className="flex flex-col gap-3">
            <div className="relative aspect-[3/4] rounded-3xl overflow-hidden bg-blush-50 shadow-card group">
              {hasImages ? (
                <>
                  <img
                    src={product.images[selectedImage].url}
                    alt={product.images[selectedImage].alt || product.name}
                    className="w-full h-full object-contain transition-all duration-500"
                  />
                  {product.images.length > 1 && (
                    <>
                      <button
                        onClick={prevImage}
                        className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/90 backdrop-blur rounded-full flex items-center justify-center shadow-soft md:opacity-0 md:group-hover:opacity-100 transition-all hover:bg-white hover:scale-110"
                      >
                        <FiChevronLeft size={20} />
                      </button>
                      <button
                        onClick={nextImage}
                        className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/90 backdrop-blur rounded-full flex items-center justify-center shadow-soft md:opacity-0 md:group-hover:opacity-100 transition-all hover:bg-white hover:scale-110"
                      >
                        <FiChevronRight size={20} />
                      </button>
                      <div className="absolute bottom-3 left-0 right-0 flex justify-center gap-1.5">
                        {product.images.map((_, i) => (
                          <button
                            key={i}
                            onClick={() => setSelectedImage(i)}
                            className={`h-2 rounded-full transition-all duration-300 ${
                              selectedImage === i
                                ? "bg-blush-400 w-6"
                                : "bg-white/60 w-2"
                            }`}
                          />
                        ))}
                      </div>
                    </>
                  )}
                </>
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center gap-3 text-blush-200">
                  <FiShoppingBag size={64} />
                  <span className="text-sm font-display italic text-blush-300">
                    Photos coming soon ♡
                  </span>
                </div>
              )}
              {product.featured && (
                <div className="absolute top-4 left-4">
                  <span className="bg-blush-400 text-white text-xs font-bold px-3 py-1.5 rounded-full shadow">
                    ✨ Featured
                  </span>
                </div>
              )}
            </div>

            {product.images.length > 1 && (
              <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-hide">
                {product.images.map((img, i) => (
                  <button
                    key={img._id || i}
                    onClick={() => setSelectedImage(i)}
                    className={`flex-shrink-0 w-16 h-16 sm:w-20 sm:h-20 rounded-xl overflow-hidden border-2 transition-all duration-200 ${
                      selectedImage === i
                        ? "border-blush-400 shadow-card scale-105"
                        : "border-transparent opacity-60 hover:opacity-100 hover:border-blush-200"
                    }`}
                  >
                    <img
                      src={img.url}
                      alt={img.alt || `Photo ${i + 1}`}
                      className="w-full h-full object-contain"
                    />
                  </button>
                ))}
              </div>
            )}

            {product.images.length > 1 && (
              <p className="text-xs text-gray-400 text-center">
                {selectedImage + 1} / {product.images.length} photos · swipe or
                click arrows
              </p>
            )}
          </div>

          <div className="flex flex-col gap-5">
            <div className="flex flex-col gap-2">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-xs font-semibold tracking-widest uppercase text-blush-400 bg-blush-50 px-3 py-1 rounded-full w-fit">
                  {product.category}
                </span>
                <span className="text-xs font-mono font-semibold text-gray-400 bg-gray-100 px-3 py-1 rounded-full w-fit tracking-wider">
                  {productCode}
                </span>
              </div>
              <h1 className="font-display text-2xl md:text-3xl lg:text-4xl font-bold text-charcoal leading-tight">
                {product.name}
              </h1>
              <div className="flex items-center gap-3 mt-1">
                <span className="font-display text-3xl md:text-4xl font-bold text-blush-500">
                  {formatPrice(product.price)}
                </span>
                <span className="text-sm text-gray-400">incl. all taxes</span>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <span
                className={`w-2.5 h-2.5 rounded-full ${
                  product.inStock ? "bg-green-400" : "bg-red-400"
                }`}
              />
              <span
                className={`text-sm font-semibold ${
                  product.inStock ? "text-green-600" : "text-red-500"
                }`}
              >
                {product.inStock
                  ? "In Stock – Ready to Order"
                  : "Currently Out of Stock"}
              </span>
            </div>

            {product.description && (
              <div className="bg-blush-50/60 rounded-2xl p-4">
                <h3 className="font-semibold text-sm text-charcoal mb-1.5">
                  Description
                </h3>
                <p className="text-gray-500 text-sm leading-relaxed whitespace-pre-line">
                  {product.description}
                </p>
              </div>
            )}

            {product.sizes?.length > 0 && (
              <div>
                <div className="flex items-center justify-between mb-2">
                  <h3 className="font-semibold text-sm text-charcoal">
                    Select Size
                  </h3>
                  {selectedSize && (
                    <span className="text-xs text-blush-400 font-medium">
                      Selected: {selectedSize}
                    </span>
                  )}
                </div>
                <div className="flex flex-wrap gap-2">
                  {product.sizes.map((s) => (
                    <button
                      key={s}
                      type="button"
                      onClick={() =>
                        setSelectedSize(s === selectedSize ? "" : s)
                      }
                      className={`min-w-[52px] px-4 py-2.5 rounded-xl text-sm font-semibold border-2 transition-all active:scale-95 ${
                        selectedSize === s
                          ? "border-blush-400 bg-blush-50 text-blush-600 shadow-card"
                          : "border-gray-200 text-gray-600 hover:border-blush-300"
                      }`}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {product.colors?.length > 0 && (
              <div>
                <div className="flex items-center justify-between mb-2">
                  <h3 className="font-semibold text-sm text-charcoal">
                    Select Colour
                  </h3>
                  {selectedColor && (
                    <span className="text-xs text-blush-400 font-medium">
                      Selected: {selectedColor}
                    </span>
                  )}
                </div>
                <div className="flex flex-wrap gap-2">
                  {product.colors.map((c) => (
                    <button
                      key={c}
                      type="button"
                      onClick={() =>
                        setSelectedColor(c === selectedColor ? "" : c)
                      }
                      className={`px-4 py-2.5 rounded-xl text-sm font-semibold border-2 transition-all active:scale-95 ${
                        selectedColor === c
                          ? "border-blush-400 bg-blush-50 text-blush-600 shadow-card"
                          : "border-gray-200 text-gray-600 hover:border-blush-300"
                      }`}
                    >
                      {c}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div className="flex flex-col gap-3 pt-2">
              <button
                onClick={handleAddToCart}
                disabled={!product.inStock}
                className={`w-full flex items-center justify-center gap-3 py-4 rounded-2xl text-base font-bold transition-all shadow-lg ${
                  product.inStock
                    ? "bg-blush-500 text-white hover:bg-blush-600 active:scale-[0.98]"
                    : "bg-gray-100 text-gray-400 cursor-not-allowed"
                }`}
              >
                <FiShoppingCart size={22} />
                {product.inStock ? "Add to Cart" : "Currently Unavailable"}
              </button>
              <a
                href={product.inStock ? whatsappUrl : "#"}
                target={product.inStock ? "_blank" : undefined}
                rel="noreferrer"
                onClick={
                  !product.inStock ? (e) => e.preventDefault() : undefined
                }
                className={`w-full flex items-center justify-center gap-3 py-4 rounded-2xl text-base font-bold transition-all shadow-lg ${
                  product.inStock
                    ? "bg-green-500 text-white hover:bg-green-600 active:scale-[0.98]"
                    : "bg-gray-100 text-gray-400 cursor-not-allowed"
                }`}
              >
                <FaWhatsapp size={22} />
                {product.inStock ? "Order via WhatsApp" : "Currently Unavailable"}
              </a>
              <a
                href={instagramDMUrl}
                target="_blank"
                rel="noreferrer"
                className="w-full flex items-center justify-center gap-3 py-4 rounded-2xl text-base font-semibold border-2 border-blush-200 text-blush-500 hover:bg-blush-50 hover:border-blush-400 transition-all active:scale-[0.98]"
              >
                <FiInstagram size={20} />
                Order via Instagram DM
              </a>
            </div>

            <div className="bg-gray-50 rounded-2xl p-4 flex flex-col gap-1.5 text-xs text-gray-500">
              <p>🇮🇳 Delivery Available Across India</p>
              <p>💬 Contact us for delivery charges</p>
              <p>✅ Order via WhatsApp or Instagram DM</p>
            </div>
          </div>
        </div>

        <ProductReviews productId={product._id} productName={product.name} />
      </div>
    </PublicLayout>
  );
}
