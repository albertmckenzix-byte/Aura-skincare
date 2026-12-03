import React from 'react';
import { Star, Heart, Eye, Check } from 'lucide-react';
import { formatPrice, toPersianDigits } from '../utils/formatters';

export default function ProductCard({
  product,
  isWishlisted = false,
  isJustAdded = false,
  showBrand = false,
  onToggleWishlist,
  onQuickView,
  onAddToCart,
}) {
  return (
    <div className="group bg-white rounded-xl border border-stone-200/80 p-4 shadow-2xs hover:shadow-md transition-all duration-300 flex flex-col justify-between">
      <div>
        {/* Image Container */}
        <div className="w-full aspect-square bg-[#F5F2EC] rounded-lg relative overflow-hidden flex items-center justify-center select-none group-hover:opacity-95 transition-opacity">
          {product.badge && (
            <span className="absolute top-2.5 right-2.5 bg-black/85 backdrop-blur-xs text-white text-[10px] font-sans font-semibold px-2 py-0.5 rounded shadow-xs z-10">
              {product.badge}
            </span>
          )}

          <button
            type="button"
            aria-label="افزودن به علاقه‌مندی‌ها"
            onClick={() => onToggleWishlist?.(product.id)}
            className="absolute top-2.5 left-2.5 w-7 h-7 bg-white/90 backdrop-blur-xs rounded-full flex items-center justify-center text-stone-700 hover:text-red-500 transition-all shadow-xs z-10 active:scale-90 cursor-pointer"
          >
            <Heart
              className={`w-3.5 h-3.5 transition-colors ${
                isWishlisted ? 'fill-red-500 text-red-500' : 'text-stone-600 stroke-[1.75]'
              }`}
            />
          </button>

          {product.image ? (
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-full object-cover object-center"
            />
          ) : (
            <span className="text-stone-400 font-sans text-xs">[ تصویر محصول ]</span>
          )}

          <div className="absolute inset-x-3 bottom-3 opacity-0 group-hover:opacity-100 transition-all duration-200 transform translate-y-2 group-hover:translate-y-0 hidden sm:block">
            <button
              type="button"
              onClick={() => onQuickView?.(product)}
              className="w-full bg-white/95 backdrop-blur-xs hover:bg-black hover:text-white text-stone-900 text-xs font-sans font-semibold py-2 rounded shadow-sm flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
            >
              <Eye className="w-3.5 h-3.5" />
              <span>مشاهده سریع</span>
            </button>
          </div>
        </div>

        {/* Meta info */}
        <div className="mt-3.5">
          <div className="flex items-center justify-between text-[10px] text-stone-400 font-medium gap-2">
            <span>{showBrand && product.brand ? product.brand : product.categoryLabel}</span>
            <span className="text-stone-500 font-normal truncate">
              {showBrand && product.productType ? product.productType : product.concern}
            </span>
          </div>

          <h3 className="font-sans font-medium text-sm text-stone-900 mt-1 group-hover:text-stone-600 transition-colors">
            {product.name}
          </h3>

          <p className="font-sans text-xs text-stone-500 mt-0.5 line-clamp-1">
            {product.actives}
          </p>

          {/* Reviews */}
          <div className="flex items-center gap-1.5 mt-2 text-stone-800">
            <div className="flex items-center text-amber-500">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-3 h-3 fill-amber-400 text-amber-400" />
              ))}
            </div>
            <span className="font-sans text-[11px] font-semibold text-stone-700">
              {toPersianDigits(product.rating)}
            </span>
            <span className="font-sans text-[11px] text-stone-400">
              ({toPersianDigits(product.reviewsCount)})
            </span>
          </div>
        </div>
      </div>

      {/* Price & Add to Cart */}
      <div className="flex items-center justify-between mt-5 pt-3 border-t border-stone-100">
        <div>
          <span className="font-sans font-semibold text-sm text-stone-900">
            {formatPrice(product.price)}
          </span>
          <span className="block text-[10px] text-stone-400 font-sans">
            {product.size}
          </span>
        </div>

        <button
          type="button"
          aria-label={`افزودن ${product.name} به سبد خرید`}
          onClick={() => onAddToCart?.(product, 1)}
          className={`w-8 h-8 rounded-full flex items-center justify-center transition-all duration-150 active:scale-95 cursor-pointer shadow-sm ${
            isJustAdded
              ? 'bg-emerald-600 text-white'
              : 'bg-black hover:bg-stone-800 text-white'
          }`}
        >
          {isJustAdded ? (
            <Check className="w-4 h-4 stroke-[2.5]" />
          ) : (
            <span className="text-xl leading-none pb-0.5 select-none">+</span>
          )}
        </button>
      </div>
    </div>
  );
}

