import React, { useState, useMemo } from 'react';
import { Star, Heart, Eye, X, Check, ShoppingBag } from 'lucide-react';
import { ALL_PRODUCTS } from '../data/productsData';
import { formatPrice, toPersianDigits } from '../utils/formatters';

const CATALOG_PRODUCTS = ALL_PRODUCTS.slice(0, 8);

const CATEGORIES = [
  { id: 'all', label: 'همه', count: CATALOG_PRODUCTS.length },
  { id: 'cleansers', label: 'پاک‌کننده‌ها', count: CATALOG_PRODUCTS.filter((p) => p.category === 'cleansers').length },
  { id: 'serums', label: 'سرم‌ها', count: CATALOG_PRODUCTS.filter((p) => p.category === 'serums').length },
  { id: 'moisturizers', label: 'مرطوب‌کننده‌ها', count: CATALOG_PRODUCTS.filter((p) => p.category === 'moisturizers').length },
  { id: 'sun-care', label: 'ضدآفتاب', count: CATALOG_PRODUCTS.filter((p) => p.category === 'sun-care').length },
  { id: 'masks', label: 'ماسک‌ها', count: CATALOG_PRODUCTS.filter((p) => p.category === 'masks').length },
];

export default function ShopSection({ onAddToCart }) {
  const [activeCategory, setActiveCategory] = useState('all');
  const [sortBy, setSortBy] = useState('featured');
  const [wishlist, setWishlist] = useState(new Set());
  const [quickViewProduct, setQuickViewProduct] = useState(null);
  const [quickViewQty, setQuickViewQty] = useState(1);
  const [addedNotice, setAddedNotice] = useState(null);

  // Toggle wishlist heart
  const toggleWishlist = (id) => {
    setWishlist((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  // Filtered and Sorted products
  const filteredProducts = useMemo(() => {
    let list = CATALOG_PRODUCTS.filter((p) => {
      if (activeCategory === 'all') return true;
      return p.category === activeCategory;
    });

    if (sortBy === 'price-low') {
      list.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-high') {
      list.sort((a, b) => b.price - a.price);
    } else if (sortBy === 'rating') {
      list.sort((a, b) => b.rating - a.rating);
    }

    return list;
  }, [activeCategory, sortBy]);

  const handleAdd = (product, quantity = 1) => {
    if (onAddToCart) {
      onAddToCart(product, quantity);
    }
    setAddedNotice(product.id);
    setTimeout(() => setAddedNotice(null), 1800);
  };

  return (
    <section id="shop-catalog" className="w-full bg-[#FAF8F5] py-16 md:py-20 border-t border-stone-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* HEADER AREA */}
        <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12">
          <span className="font-sans text-xs font-medium text-[#9A8C7E] block mb-2">
            روتین اختصاصی خود را کشف کنید
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-light text-stone-900 leading-tight mb-3">
            تمامی فرمولاسیون‌های گیاهی
          </h2>
          <p className="font-sans text-sm text-stone-600 leading-relaxed">
            ساخته‌شده با ترکیبات زیست‌فعال پاک، روغن‌های دانه‌های پرس‌سرد و عصاره‌های گیاهی برای پوستی سالم و درخشان.
          </p>
        </div>

        {/* CATEGORY FILTER TABS */}
        <div className="flex items-center justify-start sm:justify-center overflow-x-auto gap-2 sm:gap-3 pb-3 sm:pb-0 scrollbar-none mb-8 border-b border-stone-200">
          {CATEGORIES.map((cat) => {
            const isActive = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveCategory(cat.id)}
                className={`flex-shrink-0 font-sans text-xs font-medium px-4 py-3 transition-all relative border-b-2 -mb-[2px] ${
                  isActive
                    ? 'border-black text-black font-semibold'
                    : 'border-transparent text-stone-500 hover:text-stone-900'
                }`}
              >
                <span>{cat.label}</span>
                <span className="mr-1 text-[10px] text-stone-400 font-normal">
                  ({toPersianDigits(cat.count)})
                </span>
              </button>
            );
          })}
        </div>

        {/* UTILITY BAR: Item count + Sort select */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8 text-xs font-sans text-stone-600">
          <div>
            <span>نمایش </span>
            <span className="font-semibold text-stone-900">{toPersianDigits(filteredProducts.length)}</span>
            <span> از </span>
            <span className="font-semibold text-stone-900">{toPersianDigits(CATALOG_PRODUCTS.length)}</span>
            <span> محصول</span>
          </div>

          <div className="flex items-center gap-2 self-end sm:self-auto">
            <span className="text-stone-500 text-[11px]">مرتب‌سازی:</span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="bg-white border border-stone-300 rounded px-3 py-1.5 text-xs text-stone-800 focus:outline-none focus:border-stone-800 transition-colors cursor-pointer"
            >
              <option value="featured">پیشنهاد ویژه</option>
              <option value="price-low">قیمت: کم به زیاد</option>
              <option value="price-high">قیمت: زیاد به کم</option>
              <option value="rating">بالاترین امتیاز</option>
            </select>
          </div>
        </div>

        {/* 4-COLUMN RESPONSIVE PRODUCT GRID */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredProducts.map((product) => {
            const isWishlisted = wishlist.has(product.id);
            const isJustAdded = addedNotice === product.id;

            return (
              <div
                key={product.id}
                className="group bg-white rounded-xl border border-stone-200/80 p-4 shadow-2xs hover:shadow-md transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  {/* Image Container */}
                  <div className="w-full aspect-square bg-[#F5F2EC] rounded-lg relative overflow-hidden flex items-center justify-center select-none group-hover:opacity-95 transition-opacity">
                    {/* Corner Badge */}
                    {product.badge && (
                      <span className="absolute top-2.5 right-2.5 bg-black/85 backdrop-blur-xs text-white text-[10px] font-sans font-semibold px-2 py-0.5 rounded shadow-xs z-10">
                        {product.badge}
                      </span>
                    )}

                    {/* Wishlist Heart Button */}
                    <button
                      type="button"
                      aria-label="افزودن به علاقه‌مندی‌ها"
                      onClick={() => toggleWishlist(product.id)}
                      className="absolute top-2.5 left-2.5 w-7 h-7 bg-white/90 backdrop-blur-xs rounded-full flex items-center justify-center text-stone-700 hover:text-red-500 transition-all shadow-xs z-10 active:scale-90"
                    >
                      <Heart
                        className={`w-3.5 h-3.5 transition-colors ${
                          isWishlisted
                            ? 'fill-red-500 text-red-500'
                            : 'text-stone-600 stroke-[1.75]'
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
                      <span className="text-stone-400 font-sans text-xs">
                        [ تصویر محصول ]
                      </span>
                    )}

                    {/* Quick View Hover Button (Desktop) */}
                    <div className="absolute inset-x-3 bottom-3 opacity-0 group-hover:opacity-100 transition-all duration-200 transform translate-y-2 group-hover:translate-y-0 hidden sm:block">
                      <button
                        type="button"
                        onClick={() => {
                          setQuickViewProduct(product);
                          setQuickViewQty(1);
                        }}
                        className="w-full bg-white/95 backdrop-blur-xs hover:bg-black hover:text-white text-stone-900 text-xs font-sans font-semibold py-2 rounded shadow-sm flex items-center justify-center gap-1.5 transition-colors"
                      >
                        <Eye className="w-3.5 h-3.5" />
                        <span>مشاهده سریع</span>
                      </button>
                    </div>
                  </div>

                  {/* Product Category & Title */}
                  <div className="mt-3.5">
                    <span className="font-sans text-[10px] text-stone-400 font-medium block">
                      {product.categoryLabel}
                    </span>

                    <h3 className="font-sans font-medium text-sm text-stone-900 mt-1 group-hover:text-stone-600 transition-colors">
                      {product.name}
                    </h3>

                    {/* Active Ingredients */}
                    <p className="font-sans text-xs text-stone-500 mt-0.5">
                      {product.actives}
                    </p>

                    {/* Star Rating */}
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

                {/* Bottom Row: Price & Add-To-Cart */}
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
                    onClick={() => handleAdd(product, 1)}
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
          })}
        </div>

        {/* QUICK VIEW MODAL */}
        {quickViewProduct && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in duration-200">
            <div className="bg-white rounded-2xl max-w-2xl w-full p-6 sm:p-8 relative shadow-2xl border border-stone-200 max-h-[90vh] overflow-y-auto">
              {/* Close Button */}
              <button
                type="button"
                aria-label="بستن پنجره"
                onClick={() => setQuickViewProduct(null)}
                className="absolute top-4 left-4 p-1.5 text-stone-400 hover:text-stone-900 transition-colors rounded-full hover:bg-stone-100"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-8 items-start">
                {/* Product Image */}
                <div className="aspect-square bg-[#F5F2EC] rounded-xl overflow-hidden flex items-center justify-center text-stone-400 font-sans text-xs select-none relative">
                  {quickViewProduct.image ? (
                    <img
                      src={quickViewProduct.image}
                      alt={quickViewProduct.name}
                      className="w-full h-full object-cover object-center"
                    />
                  ) : (
                    <span>[ تصویر محصول ]</span>
                  )}
                  {quickViewProduct.badge && (
                    <span className="absolute top-3 right-3 bg-black text-white text-[10px] font-sans font-semibold px-2 py-0.5 rounded">
                      {quickViewProduct.badge}
                    </span>
                  )}
                </div>

                {/* Details */}
                <div className="flex flex-col">
                  <span className="font-sans text-[11px] text-stone-400 font-medium">
                    {quickViewProduct.categoryLabel}
                  </span>

                  <h3 className="font-serif text-2xl font-light text-stone-900 mt-1">
                    {quickViewProduct.name}
                  </h3>

                  <p className="font-sans text-xs text-[#9A8C7E] font-medium mt-1">
                    ترکیبات کلیدی: {quickViewProduct.actives}
                  </p>

                  <div className="flex items-center gap-2 mt-2">
                    <div className="flex items-center text-amber-500">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                      ))}
                    </div>
                    <span className="text-xs font-semibold text-stone-800">
                      {toPersianDigits(quickViewProduct.rating)}
                    </span>
                    <span className="text-xs text-stone-400">
                      ({toPersianDigits(quickViewProduct.reviewsCount)} نظر تاییدشده)
                    </span>
                  </div>

                  <div className="mt-3 text-lg font-semibold text-stone-900">
                    {formatPrice(quickViewProduct.price)}
                    <span className="text-xs text-stone-500 font-normal mr-2">
                      ({quickViewProduct.size})
                    </span>
                  </div>

                  <p className="font-sans text-xs text-stone-600 mt-3 leading-relaxed">
                    {quickViewProduct.description}
                  </p>

                  {/* Key Benefits */}
                  <div className="mt-4 pt-3 border-t border-stone-100">
                    <span className="font-sans text-[11px] font-semibold text-stone-900 block mb-1.5">
                      مزایای کلیدی گیاهی
                    </span>
                    <ul className="space-y-1 text-xs text-stone-600 font-sans">
                      {quickViewProduct.benefits.map((benefit, i) => (
                        <li key={i} className="flex items-center gap-1.5">
                          <span className="text-emerald-700">✓</span>
                          <span>{benefit}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Quantity & Add to Cart */}
                  <div className="mt-6 pt-4 border-t border-stone-200 flex items-center gap-3">
                    <div className="flex items-center border border-stone-300 rounded">
                      <button
                        type="button"
                        onClick={() => setQuickViewQty(Math.max(1, quickViewQty - 1))}
                        className="px-2.5 py-2 text-stone-600 hover:text-black transition-colors"
                      >
                        -
                      </button>
                      <span className="px-3 text-xs font-semibold text-stone-800">
                        {toPersianDigits(quickViewQty)}
                      </span>
                      <button
                        type="button"
                        onClick={() => setQuickViewQty(quickViewQty + 1)}
                        className="px-2.5 py-2 text-stone-600 hover:text-black transition-colors"
                      >
                        +
                      </button>
                    </div>

                    <button
                      type="button"
                      onClick={() => {
                        handleAdd(quickViewProduct, quickViewQty);
                        setQuickViewProduct(null);
                      }}
                      className="flex-1 bg-black hover:bg-stone-800 text-white font-sans text-xs font-medium py-2.5 px-4 rounded transition-colors flex items-center justify-center gap-2 cursor-pointer"
                    >
                      <ShoppingBag className="w-3.5 h-3.5" />
                      <span>افزودن به سبد خرید • {formatPrice(quickViewProduct.price * quickViewQty)}</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
