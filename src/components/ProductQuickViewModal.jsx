import React, { useState } from 'react';
import { Star, ShoppingBag, X } from 'lucide-react';
import { formatPrice, toPersianDigits } from '../utils/formatters';

export default function ProductQuickViewModal({ product, onClose, onAddToCart }) {
  const [quantity, setQuantity] = useState(1);

  if (!product) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="bg-white rounded-2xl max-w-2xl w-full p-6 sm:p-8 relative shadow-2xl border border-stone-200 max-h-[90vh] overflow-y-auto">
        <button
          type="button"
          aria-label="بستن پنجره"
          onClick={onClose}
          className="absolute top-4 left-4 p-1.5 text-stone-400 hover:text-stone-900 transition-colors rounded-full hover:bg-stone-100 cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-8 items-start">
          {/* Product Image */}
          <div className="aspect-square bg-[#F5F2EC] rounded-xl overflow-hidden flex items-center justify-center select-none relative shadow-inner">
            {product.image ? (
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-full object-cover object-center"
              />
            ) : (
              <span className="text-stone-400 font-sans text-xs">[ تصویر محصول ]</span>
            )}
            {product.badge && (
              <span className="absolute top-3 right-3 bg-black text-white text-[10px] font-sans font-semibold px-2 py-0.5 rounded">
                {product.badge}
              </span>
            )}
          </div>

          {/* Details */}
          <div className="flex flex-col">
            <div className="flex items-center gap-2 text-[11px] font-sans">
              {product.brand && (
                <span className="text-stone-900 font-semibold">{product.brand}</span>
              )}
              {product.brand && <span className="text-stone-300">•</span>}
              <span className="text-stone-400 font-medium">{product.categoryLabel}</span>
            </div>

            <h3 className="font-serif text-2xl font-light text-stone-900 mt-1">
              {product.name}
            </h3>

            <p className="font-sans text-xs text-[#9A8C7E] font-medium mt-1">
              ترکیبات کلیدی: {product.actives}
            </p>

            <div className="flex items-center gap-2 mt-2">
              <div className="flex items-center text-amber-500">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                ))}
              </div>
              <span className="text-xs font-semibold text-stone-800">
                {toPersianDigits(product.rating)}
              </span>
              <span className="text-xs text-stone-400">
                ({toPersianDigits(product.reviewsCount)} نظر تاییدشده)
              </span>
            </div>

            <div className="mt-3 text-lg font-semibold text-stone-900">
              {formatPrice(product.price)}
              <span className="text-xs text-stone-500 font-normal mr-2">
                ({product.size})
              </span>
            </div>

            <p className="font-sans text-xs text-stone-600 mt-3 leading-relaxed">
              {product.description}
            </p>

            {/* Benefits */}
            <div className="mt-4 pt-3 border-t border-stone-100">
              <span className="font-sans text-[11px] font-semibold text-stone-900 block mb-1.5">
                مزایای کلیدی گیاهی
              </span>
              <ul className="space-y-1 text-xs text-stone-600 font-sans">
                {product.benefits.map((benefit, i) => (
                  <li key={i} className="flex items-center gap-1.5">
                    <span className="text-emerald-700">✓</span>
                    <span>{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* How to use */}
            <div className="mt-3 pt-3 border-t border-stone-100">
              <span className="font-sans text-[11px] font-semibold text-stone-900 block mb-1">
                نحوه استفاده
              </span>
              <p className="text-xs text-stone-600 font-sans leading-relaxed">
                {product.usage}
              </p>
            </div>

            {/* Quantity & Add to Cart */}
            <div className="mt-6 pt-4 border-t border-stone-200 flex items-center gap-3">
              <div className="flex items-center border border-stone-300 rounded">
                <button
                  type="button"
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="px-2.5 py-2 text-stone-600 hover:text-black transition-colors cursor-pointer"
                >
                  -
                </button>
                <span className="px-3 text-xs font-semibold text-stone-800">
                  {toPersianDigits(quantity)}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity(quantity + 1)}
                  className="px-2.5 py-2 text-stone-600 hover:text-black transition-colors cursor-pointer"
                >
                  +
                </button>
              </div>

              <button
                type="button"
                onClick={() => {
                  onAddToCart(product, quantity);
                  onClose();
                }}
                className="flex-1 bg-black hover:bg-stone-800 text-white font-sans text-xs font-medium py-2.5 px-4 rounded transition-colors flex items-center justify-center gap-2 cursor-pointer"
              >
                <ShoppingBag className="w-3.5 h-3.5" />
                <span>افزودن به سبد خرید • {formatPrice(product.price * quantity)}</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

