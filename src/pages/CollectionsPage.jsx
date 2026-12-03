import React, { useState, useMemo } from 'react';
import {
  ArrowRight,
  Search,
  X,
  Sparkles,
  MapPin,
  SlidersHorizontal,
} from 'lucide-react';
import { ALL_PRODUCTS, BRANDS } from '../data/productsData';
import { toPersianDigits } from '../utils/formatters';
import ProductCard from '../components/ProductCard';
import ProductQuickViewModal from '../components/ProductQuickViewModal';

const PRODUCT_TYPES = [
  { id: 'all', label: 'همه محصولات' },
  { id: 'بهداشتی و مراقبتی', label: 'بهداشتی و مراقبتی' },
  { id: 'آرایشی و زیبایی', label: 'آرایشی و زیبایی' },
];

function sortProducts(list, sortBy) {
  const copy = [...list];
  if (sortBy === 'price-low') {
    copy.sort((a, b) => a.price - b.price);
  } else if (sortBy === 'price-high') {
    copy.sort((a, b) => b.price - a.price);
  } else if (sortBy === 'rating') {
    copy.sort((a, b) => b.rating - a.rating);
  } else if (sortBy === 'bestsellers') {
    copy.sort((a, b) => (b.isBestSeller ? 1 : 0) - (a.isBestSeller ? 1 : 0));
  }
  return copy;
}

export default function CollectionsPage({
  initialBrand = 'all',
  onNavigateHome,
  onAddToCart,
}) {
  const [selectedBrandId, setSelectedBrandId] = useState(initialBrand);
  const [productTypeFilter, setProductTypeFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('featured');
  const [wishlist, setWishlist] = useState(new Set());
  const [quickViewProduct, setQuickViewProduct] = useState(null);
  const [addedId, setAddedId] = useState(null);

  const toggleWishlist = (id) => {
    setWishlist((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const handleAdd = (product, quantity = 1) => {
    if (onAddToCart) {
      onAddToCart(product, quantity);
    }
    setAddedId(product.id);
    setTimeout(() => setAddedId(null), 1800);
  };

  const handleClearFilters = () => {
    setSelectedBrandId('all');
    setProductTypeFilter('all');
    setSearchQuery('');
    setSortBy('featured');
  };

  // Filter products by search query and productType (before brand selection, for live brand counts)
  const baseMatchedProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return ALL_PRODUCTS.filter((product) => {
      if (productTypeFilter !== 'all' && product.productType !== productTypeFilter) {
        return false;
      }

      if (query) {
        const brandObj = BRANDS.find((b) => b.id === product.brandId);
        const searchableFields = [
          product.name,
          product.brand,
          product.brandLatin,
          product.categoryLabel,
          product.productType,
          product.actives,
          product.concern,
          brandObj?.origin || '',
          brandObj?.specialty || '',
        ];

        const matches = searchableFields.some((field) =>
          field.toLowerCase().includes(query)
        );
        if (!matches) return false;
      }

      return true;
    });
  }, [productTypeFilter, searchQuery]);

  // Compute live product count per brand
  const brandCounts = useMemo(() => {
    const counts = {};
    for (const brand of BRANDS) {
      counts[brand.id] = 0;
    }
    for (const product of baseMatchedProducts) {
      counts[product.brandId] = (counts[product.brandId] || 0) + 1;
    }
    return counts;
  }, [baseMatchedProducts]);

  // Final filtered & sorted products
  const finalProducts = useMemo(() => {
    const filtered =
      selectedBrandId === 'all'
        ? baseMatchedProducts
        : baseMatchedProducts.filter((p) => p.brandId === selectedBrandId);
    return sortProducts(filtered, sortBy);
  }, [baseMatchedProducts, selectedBrandId, sortBy]);

  // Group products by brand when viewing all brands
  const groupedSections = useMemo(() => {
    if (selectedBrandId !== 'all') return [];
    return BRANDS.map((brand) => ({
      brand,
      products: sortProducts(
        baseMatchedProducts.filter((p) => p.brandId === brand.id),
        sortBy
      ),
    })).filter((section) => section.products.length > 0);
  }, [baseMatchedProducts, selectedBrandId, sortBy]);

  const activeBrand = BRANDS.find((b) => b.id === selectedBrandId) || null;
  const hasActiveFilters =
    selectedBrandId !== 'all' ||
    productTypeFilter !== 'all' ||
    searchQuery.trim().length > 0;

  return (
    <div className="w-full bg-[#FAF8F5] pb-24">
      {/* 1. BREADCRUMBS & BACK LINK */}
      <div className="border-b border-stone-200/80 bg-white/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex items-center justify-between text-xs font-sans text-stone-500">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onNavigateHome}
              className="hover:text-black transition-colors flex items-center gap-1 font-medium text-stone-700 cursor-pointer"
            >
              <ArrowRight className="w-3.5 h-3.5" />
              <span>خانه</span>
            </button>
            <span className="text-stone-300">/</span>
            <span className="text-stone-900 font-semibold">مجموعه‌ها و برندها</span>
          </div>

          <span className="hidden sm:inline text-stone-400">
            {toPersianDigits(BRANDS.length)} برند منتخب • {toPersianDigits(ALL_PRODUCTS.length)} محصول آرایشی و بهداشتی
          </span>
        </div>
      </div>

      {/* 2. EDITORIAL HEADER BANNER */}
      <section className="border-b border-stone-200/80 py-12 md:py-16 text-center px-4 bg-[#FAF8F5]">
        <div className="max-w-3xl mx-auto space-y-3">
          <span className="font-sans text-xs font-medium text-[#9A8C7E] block">
            مجموعه‌های منتخب آرایشی و بهداشتی
          </span>
          <h1 className="font-serif text-3xl sm:text-5xl font-light text-stone-900 leading-tight">
            جست‌وجو و کشف محصولات بر اساس برند
          </h1>
          <p className="font-sans text-sm text-stone-600 max-w-xl mx-auto leading-relaxed pt-1">
            نام برند مورد نظر خود را جست‌وجو کنید یا از میان برندهای منتخب مراقبت از پوست و آرایشی، محصولات متناسب با روتین خود را بیابید.
          </p>
        </div>
      </section>

      {/* 3. SEARCH & FILTER CONTROLS */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        <div className="bg-white rounded-2xl border border-stone-200/80 p-4 sm:p-5 shadow-2xs space-y-4">
          <div className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4">
            {/* Search Input */}
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-stone-400 absolute right-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="جست‌وجوی برند (مثلاً آئورا، لومیر، Lumière) یا نام محصول و ترکیب..."
                className="w-full bg-[#FAF8F5] border border-stone-200 rounded-xl pr-10 pl-9 py-2.5 text-xs sm:text-sm font-sans text-stone-800 placeholder-stone-400 focus:outline-none focus:border-stone-800 focus:bg-white transition-colors"
              />
              {searchQuery && (
                <button
                  type="button"
                  aria-label="پاک کردن جست‌وجو"
                  onClick={() => setSearchQuery('')}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-stone-400 hover:text-black p-0.5 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            {/* Product Type Pills & Sort */}
            <div className="flex flex-wrap items-center justify-between lg:justify-end gap-2.5">
              <div className="flex flex-wrap items-center gap-1.5">
                {PRODUCT_TYPES.map((type) => {
                  const isActive = productTypeFilter === type.id;
                  return (
                    <button
                      key={type.id}
                      type="button"
                      onClick={() => setProductTypeFilter(type.id)}
                      className={`font-sans text-xs px-3.5 py-2 rounded-full transition-all cursor-pointer ${
                        isActive
                          ? 'bg-black text-white font-medium shadow-2xs'
                          : 'bg-[#FAF8F5] text-stone-700 border border-stone-200 hover:border-stone-400'
                      }`}
                    >
                      {type.label}
                    </button>
                  );
                })}
              </div>

              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                aria-label="مرتب‌سازی محصولات"
                className="bg-[#FAF8F5] border border-stone-200 rounded-lg px-3 py-2 text-xs font-sans text-stone-800 focus:outline-none focus:border-stone-800 cursor-pointer"
              >
                <option value="featured">پیشنهاد ویژه</option>
                <option value="bestsellers">ابتدا پرفروش‌ترین‌ها</option>
                <option value="price-low">قیمت: کم به زیاد</option>
                <option value="price-high">قیمت: زیاد به کم</option>
                <option value="rating">بالاترین امتیاز</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* 4. BRAND DIRECTORY CARDS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-4">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-[#9A8C7E]" />
            <h2 className="font-sans text-sm font-semibold text-stone-900">
              انتخاب برند
            </h2>
          </div>

          {selectedBrandId !== 'all' && (
            <button
              type="button"
              onClick={() => setSelectedBrandId('all')}
              className="font-sans text-xs font-medium text-stone-600 hover:text-black underline underline-offset-4 cursor-pointer"
            >
              نمایش همه برندها
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {BRANDS.map((brand) => {
            const count = brandCounts[brand.id] || 0;
            const isSelected = selectedBrandId === brand.id;
            const isMuted = count === 0;

            return (
              <button
                key={brand.id}
                type="button"
                onClick={() =>
                  setSelectedBrandId((prev) => (prev === brand.id ? 'all' : brand.id))
                }
                className={`text-right rounded-2xl p-4 border transition-all duration-200 flex items-center gap-4 cursor-pointer ${
                  isSelected
                    ? 'bg-[#EAE4DC] border-stone-900 shadow-sm'
                    : isMuted
                    ? 'bg-white/50 border-stone-200/60 opacity-55 hover:opacity-90'
                    : 'bg-white border-stone-200/80 hover:border-stone-400 hover:shadow-xs'
                }`}
              >
                <div className="w-16 h-16 rounded-xl overflow-hidden flex-shrink-0 bg-[#F5F2EC] border border-stone-200/70">
                  <img
                    src={brand.image}
                    alt={brand.name}
                    className="w-full h-full object-cover object-center"
                  />
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-sans text-sm font-semibold text-stone-900 truncate">
                      {brand.name}
                    </h3>
                    <span
                      className={`text-[10px] font-sans px-2 py-0.5 rounded-full flex-shrink-0 ${
                        isSelected
                          ? 'bg-black text-white font-medium'
                          : 'bg-[#FAF8F5] text-stone-600 border border-stone-200/80'
                      }`}
                    >
                      {toPersianDigits(count)} محصول
                    </span>
                  </div>

                  <span
                    dir="ltr"
                    className="font-cormorant text-xs text-stone-500 italic block truncate text-right"
                  >
                    {brand.latinName}
                  </span>

                  <p className="font-sans text-[11px] text-stone-500 mt-1 truncate">
                    {brand.origin} • {brand.specialty}
                  </p>
                </div>
              </button>
            );
          })}
        </div>

        {/* Summary & Reset Row */}
        <div className="flex items-center justify-between text-xs font-sans text-stone-500 pt-5">
          <div>
            <span>نمایش </span>
            <span className="font-semibold text-stone-900">
              {toPersianDigits(finalProducts.length)}
            </span>
            <span> محصول</span>
            {activeBrand && (
              <span>
                {' '}
                در برند <strong className="text-stone-900">{activeBrand.name}</strong>
              </span>
            )}
          </div>

          {hasActiveFilters && (
            <button
              type="button"
              onClick={handleClearFilters}
              className="text-stone-600 hover:text-black font-medium underline underline-offset-4 cursor-pointer"
            >
              بازنشانی همه فیلترها
            </button>
          )}
        </div>
      </section>

      {/* 5. BRAND SPOTLIGHT & PRODUCT RESULTS */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4">
        {finalProducts.length === 0 ? (
          <div className="bg-white rounded-2xl border border-stone-200/80 p-12 text-center max-w-md mx-auto my-10">
            <SlidersHorizontal className="w-10 h-10 text-stone-400 mx-auto mb-3" />
            <h3 className="font-serif text-2xl text-stone-900 mb-2">
              محصول یا برندی یافت نشد
            </h3>
            <p className="font-sans text-xs text-stone-500 mb-6 leading-relaxed">
              محصولی مطابق با نام برند یا عبارت جست‌وجوشده پیدا نشد. عبارت دیگری امتحان کنید یا فیلترها را بازنشانی نمایید.
            </p>
            <button
              type="button"
              onClick={handleClearFilters}
              className="bg-black hover:bg-stone-800 text-white font-sans text-xs px-6 py-2.5 rounded font-medium transition-colors cursor-pointer"
            >
              نمایش همه برندها و محصولات
            </button>
          </div>
        ) : activeBrand ? (
          /* SINGLE SELECTED BRAND VIEW */
          <div className="space-y-8">
            <div className="bg-[#EAE4DC] rounded-2xl p-6 sm:p-8 border border-stone-300/40 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
              <div className="flex items-start sm:items-center gap-5">
                <div className="w-20 h-20 rounded-xl overflow-hidden flex-shrink-0 bg-[#E3DDD5] border border-stone-300/50 shadow-xs">
                  <img
                    src={activeBrand.image}
                    alt={activeBrand.name}
                    className="w-full h-full object-cover object-center"
                  />
                </div>
                <div className="space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="bg-white/90 text-stone-800 text-[10px] font-sans font-semibold px-2.5 py-0.5 rounded-full">
                      {activeBrand.badge}
                    </span>
                    <span className="inline-flex items-center gap-1 text-[11px] font-sans text-stone-600">
                      <MapPin className="w-3 h-3" />
                      {activeBrand.origin}
                    </span>
                  </div>
                  <div className="flex flex-wrap items-baseline gap-2.5">
                    <h2 className="font-serif text-2xl sm:text-3xl font-normal text-stone-900">
                      {activeBrand.name}
                    </h2>
                    <span dir="ltr" className="font-cormorant text-base text-stone-600 italic">
                      {activeBrand.latinName}
                    </span>
                  </div>
                  <p className="font-sans text-xs sm:text-sm text-stone-700 max-w-2xl leading-relaxed">
                    {activeBrand.tagline}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setSelectedBrandId('all')}
                className="bg-white hover:bg-stone-50 text-stone-900 border border-stone-300 font-sans text-xs font-medium px-5 py-2.5 rounded-lg transition-colors flex-shrink-0 cursor-pointer"
              >
                مشاهده همه برندها
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {finalProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  isWishlisted={wishlist.has(product.id)}
                  isJustAdded={addedId === product.id}
                  onToggleWishlist={toggleWishlist}
                  onQuickView={setQuickViewProduct}
                  onAddToCart={handleAdd}
                />
              ))}
            </div>
          </div>
        ) : (
          /* ALL BRANDS GROUPED VIEW */
          <div className="space-y-12 pt-2">
            {groupedSections.map(({ brand, products }) => (
              <section key={brand.id} className="space-y-5">
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 pb-3 border-b border-stone-200/90">
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-baseline gap-2.5">
                      <h2 className="font-serif text-2xl sm:text-[28px] font-normal text-stone-900">
                        {brand.name}
                      </h2>
                      <span dir="ltr" className="font-cormorant text-sm text-stone-500 italic">
                        {brand.latinName}
                      </span>
                      <span className="text-[11px] font-sans text-[#9A8C7E] font-medium">
                        • {brand.specialty}
                      </span>
                    </div>
                    <p className="font-sans text-xs text-stone-600 max-w-2xl">
                      {brand.tagline}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => setSelectedBrandId(brand.id)}
                    className="font-sans text-xs font-semibold text-stone-900 underline underline-offset-4 hover:opacity-75 transition-opacity self-start sm:self-end flex-shrink-0 cursor-pointer"
                  >
                    مشاهده اختصاصی ({toPersianDigits(products.length)} محصول) ←
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                  {products.map((product) => (
                    <ProductCard
                      key={product.id}
                      product={product}
                      isWishlisted={wishlist.has(product.id)}
                      isJustAdded={addedId === product.id}
                      onToggleWishlist={toggleWishlist}
                      onQuickView={setQuickViewProduct}
                      onAddToCart={handleAdd}
                    />
                  ))}
                </div>
              </section>
            ))}
          </div>
        )}
      </main>

      {/* 6. QUICK VIEW MODAL */}
      <ProductQuickViewModal
        key={quickViewProduct?.id || 'closed'}
        product={quickViewProduct}
        onClose={() => setQuickViewProduct(null)}
        onAddToCart={handleAdd}
      />
    </div>
  );
}
