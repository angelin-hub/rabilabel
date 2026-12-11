import { Link } from "react-router-dom";
import { useState } from "react";
import { FaWhatsapp } from "react-icons/fa";
import { FiInstagram, FiShoppingBag } from "react-icons/fi";
import { formatPrice, buildWhatsAppUrl, buildInstagramDMUrl, parseJsonArray, getProductCode } from "@/lib/utils";
import Badge from "@/components/ui/Badge";

function getProductId(product) {
  return String(product._id || product.id || "");
}

export default function ProductCard({ product }) {
  const [hovered, setHovered] = useState(false);
  const productId = getProductId(product);
  const sizes = parseJsonArray(product.sizes);
  const colors = parseJsonArray(product.colors);
  const mainImage = product.images?.[0]?.url;
  const secondImage = product.images?.[1]?.url;

  const whatsappUrl = buildWhatsAppUrl(
    "+919566409117",
    product.name,
    product.price,
    null,
    null,
    productId,
    product.code
  );
  const instagramDMUrl = buildInstagramDMUrl("rabi._.label");

  return (
    <div
      className="card group cursor-pointer"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <Link to={`/shop/${productId}`}>
        <div className="relative aspect-[3/4] bg-blush-50 overflow-hidden rounded-t-3xl">
          {mainImage ? (
            <>
              <img
                src={mainImage}
                alt={product.images[0]?.alt || product.name}
                className={`w-full h-full object-cover transition-all duration-500 ${
                  hovered && secondImage ? "opacity-0" : "opacity-100"
                }`}
              />
              {secondImage && (
                <img
                  src={secondImage}
                  alt={product.name}
                  className={`w-full h-full object-cover transition-all duration-500 absolute inset-0 ${
                    hovered ? "opacity-100" : "opacity-0"
                  }`}
                />
              )}
            </>
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-center gap-2 text-blush-200">
              <FiShoppingBag size={40} />
              <span className="text-xs font-display italic">
                Photo coming soon
              </span>
            </div>
          )}

          <div className="absolute top-3 left-3 flex flex-col gap-1.5">
            {product.featured && <Badge variant="blush">✨ Featured</Badge>}
            {!product.inStock && <Badge variant="danger">Sold Out</Badge>}
          </div>

          <div
            className={`absolute inset-0 bg-black/5 transition-opacity duration-300 ${
              hovered ? "opacity-100" : "opacity-0"
            }`}
          />
        </div>
      </Link>

      <div className="p-4 flex flex-col gap-3">
        <Link to={`/shop/${productId}`}>
          <h3 className="font-semibold text-charcoal text-sm leading-snug hover:text-blush-500 transition-colors line-clamp-2">
            {product.name}
          </h3>
        </Link>

        <span className="text-xs font-mono text-gray-400 bg-gray-100 px-2 py-0.5 rounded-md w-fit tracking-wider">
          {product.code || getProductCode(productId)}
        </span>

        <div className="flex items-center justify-between">
          <span className="font-display text-lg font-bold text-blush-500">
            {formatPrice(product.price)}
          </span>
          {sizes.length > 0 && (
            <div className="flex gap-1 flex-wrap justify-end">
              {sizes.slice(0, 3).map((s) => (
                <span
                  key={s}
                  className="text-xs px-1.5 py-0.5 rounded bg-blush-50 text-blush-400 font-medium"
                >
                  {s}
                </span>
              ))}
              {sizes.length > 3 && (
                <span className="text-xs px-1.5 py-0.5 rounded bg-blush-50 text-blush-400 font-medium">
                  +{sizes.length - 3}
                </span>
              )}
            </div>
          )}
        </div>

        {colors.length > 0 && (
          <div className="flex gap-1.5 items-center flex-wrap">
            <span className="text-xs text-gray-400">Colors:</span>
            {colors.map((c) => (
              <span key={c} className="text-xs text-gray-500 font-medium">
                {c}
              </span>
            ))}
          </div>
        )}

        <div className="flex gap-2 mt-1">
          <a
            href={product.inStock ? whatsappUrl : "#"}
            target={product.inStock ? "_blank" : undefined}
            rel="noreferrer"
            onClick={!product.inStock ? (e) => e.preventDefault() : undefined}
            className={`flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-xl text-xs font-semibold transition-all duration-200 ${
              product.inStock
                ? "bg-green-500 text-white hover:bg-green-600 active:scale-95"
                : "bg-gray-100 text-gray-400 cursor-not-allowed"
            }`}
          >
            <FaWhatsapp size={14} />
            {product.inStock ? "Order" : "Sold Out"}
          </a>
          <Link
            to={`/shop/${productId}`}
            className="flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl bg-blush-50 text-blush-500 hover:bg-blush-100 transition-all duration-200 text-xs font-semibold active:scale-95"
          >
            View
          </Link>
          <a
            href={instagramDMUrl}
            target="_blank"
            rel="noreferrer"
            className="flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl bg-blush-50 text-blush-500 hover:bg-blush-100 transition-all duration-200 text-xs font-semibold active:scale-95"
          >
            <FiInstagram size={14} />
          </a>
        </div>
      </div>
    </div>
  );
}
