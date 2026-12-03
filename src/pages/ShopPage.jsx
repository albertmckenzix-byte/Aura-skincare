import React, { useState, useMemo } from 'react';
import { X, Search, SlidersHorizontal, ArrowRight } from 'lucide-react';
import { ALL_PRODUCTS } from '../data/productsData';
import { toPersianDigits } from '../utils/formatters';
import ProductCard from '../components/ProductCard';
import ProductQuickViewModal from '../components/ProductQuickViewModal';

export default function ShopPage({ initialCategory = 'all', onNavigateHome, onAddToCart }) {
  const [activeCategory, setActiveCategory] = useState(initialCategory);
  const [selectedConcern, setSelectedConcern] = useState('all');
  const [selectedPriceRange, setSelectedPriceRange] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('featured');
  const [wishlist, setWishlist] = useState(new Set());
  const [quickViewProduct, setQuickViewProduct] = useState(null);
  const [addedId, setAddedId] = useState(null);

  const categories = [
    { id: 'all', label: 'همه محصولات', count: ALL_PRODUCTS.length },
    { id: 'cleansers', label: 'پاک‌کننده‌ها', count: ALL_PRODUCTS.filter((p) => p.category === 'cleansers').length },
    { id: 'serums', label: 'سرم‌ها و روغن‌ها', count: ALL_PRODUCTS.filter((p) => p.category === 'serums').length },
    { id: 'moisturizers', label: 'مرطوب‌کننده‌ها', count: ALL_PRODUCTS.filter((p) => p.category === 'moisturizers').length },
    { id: 'sun-care', label: 'ضدآفتاب', count: ALL_PRODUCTS.filter((p) => p.category === 'sun-care').length },
    { id: 'toners', label: 'تونرها و میست‌ها', count: ALL_PRODUCTS.filter((p) => p.category === 'toners').length },
    { id: 'masks', label: 'ماسک‌ها', count: ALL_PRODUCTS.filter((p) => p.category === 'masks').length },
    { id: 'cosmetics', label: 'آرایشی و زیبایی', count: ALL_PRODUCTS.filter((p) => p.category === 'cosmetics').length },
    { id: 'new-arrivals', label: 'جدیدترین‌ها', count: ALL_PRODUCTS.filter((p) => p.badge === 'جدید').length },
  ];

  const skinConcerns = [
    'all',
    'شفافیت و درخشندگی',
    'آبرسانی عمیق',
    'تقویت سد دفاعی پوست',
    'آرامش‌بخش و ضدقرمزی',
    'کنترل منافذ و شفاف‌سازی',
  ];

  const activeCategoryLabel =
    categories.find((c) => c.id === activeCategory)?.label || activeCategory;

  // Wishlist toggle
  const toggleWishlist = (id) => {
    setWishlist((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  // Filter & Sort Logic
  const filteredProducts = useMemo(() => {
    let list = ALL_PRODUCTS.filter((product) => {
      // Category filter
      if (activeCategory === 'new-arrivals') {
        if (product.badge !== 'جدید') return false;
      } else if (activeCategory !== 'all' && product.category !== activeCategory) {
        return false;
      }

      // Concern filter
      if (selectedConcern !== 'all' && product.concern !== selectedConcern) {
        return false;
      }

      // Price range
      if (selectedPriceRange === 'under-30' && product.price >= 30) return false;
      if (selectedPriceRange === '30-45' && (product.price < 30 || product.price > 45)) return false;
      if (selectedPriceRange === 'over-45' && product.price <= 45) return false;

      // Search query
      if (searchQuery.trim()) {
        const query = searchQuery.toLowerCase();
        const matchesName = product.name.toLowerCase().includes(query);
        const matchesActives = product.actives.toLowerCase().includes(query);
        const matchesCategory = product.categoryLabel.toLowerCase().includes(query);
        const matchesConcern = product.concern.toLowerCase().includes(query);
        if (!matchesName && !matchesActives && !matchesCategory && !matchesConcern) return false;
      }

      return true;
    });

    // Sorting
    if (sortBy === 'price-low') {
      list.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-high') {
      list.sort((a, b) => b.price - a.price);
    } else if (sortBy === 'rating') {
      list.sort((a, b) => b.rating - a.rating);
    } else if (sortBy === 'bestsellers') {
      list.sort((a, b) => (b.isBestSeller ? 1 : 0) - (a.isBestSeller ? 1 : 0));
    }

    return list;
  }, [activeCategory, selectedConcern, selectedPriceRange, searchQuery, sortBy]);

  const handleAdd = (product, quantity = 1) => {
    if (onAddToCart) {
      onAddToCart(product, quantity);
    }
    setAddedId(product.id);
    setTimeout(() => setAddedId(null), 1800);
  };

  const handleClearFilters = () => {
    setActiveCategory('all');
    setSelectedConcern('all');
    setSelectedPriceRange('all');
    setSearchQuery('');
    setSortBy('featured');
  };

  const hasActiveFilters =
    activeCategory !== 'all' ||
    selectedConcern !== 'all' ||
    selectedPriceRange !== 'all' ||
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
              className="hover:text-black transition-colors flex items-center gap-1 font-medium text-stone-700"
            >
              <ArrowRight className="w-3.5 h-3.5" />
              <span>خانه</span>
            </button>
            <span className="text-stone-300">/</span>
            <span className="text-stone-900 font-semibold">
              فروشگاه محصولات
            </span>
          </div>

          <span className="hidden sm:inline text-stone-400">
            {toPersianDigits(filteredProducts.length)} محصول موجود
          </span>
        </div>
      </div>

      {/* 2. SHOP PAGE HEADER BANNER */}
      <section className="border-b border-stone-200/80 py-12 md:py-16 text-center px-4 bg-[#FAF8F5]">
        <div className="max-w-3xl mx-auto space-y-3">
          <span className="font-sans text-xs font-medium text-[#9A8C7E] block">
            علم خالص گیاه‌شناسی
          </span>
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-light text-stone-900 leading-tight">
            همه محصولات مراقبت از پوست
          </h1>
          <p className="font-sans text-sm text-stone-600 max-w-xl mx-auto leading-relaxed pt-1">
            مجموعه کامل فرمولاسیون‌های گیاهی، پرس‌سرد و تأییدشده بالینی ما را کاوش کنید؛ ساخته‌شده برای تقویت شادابی و سلامت طبیعی پوست شما.
          </p>
        </div>
      </section>

      {/* 3. CATEGORY FILTER TABS BAR */}
      <div className="sticky top-28 z-30 bg-[#FAF8F5]/95 backdrop-blur-md border-b border-stone-200 shadow-2xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-start md:justify-center overflow-x-auto gap-2 sm:gap-3 py-3 scrollbar-none">
            {categories.map((cat) => {
              const isActive = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setActiveCategory(cat.id)}
                  className={`flex-shrink-0 font-sans text-xs px-4 py-2 rounded-full transition-all duration-200 cursor-pointer ${
                    isActive
                      ? 'bg-black text-white font-medium shadow-sm'
                      : 'bg-white text-stone-700 border border-stone-200/80 hover:border-stone-400 hover:text-black'
                  }`}
                >
                  <span>{cat.label}</span>
                  <span className={`mr-1.5 text-[10px] ${isActive ? 'text-stone-300' : 'text-stone-400'}`}>
                    ({toPersianDigits(cat.count)})
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* 4. UTILITY CONTROLS BAR: Search, Concern, Price & Sort */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-6">
        <div className="bg-white rounded-xl border border-stone-200/80 p-4 shadow-2xs flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4">
          {/* Search Box */}
          <div className="relative flex-1 max-w-md">
            <Search className="w-4 h-4 text-stone-400 absolute right-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="جست‌وجو بر اساس ترکیب، محصول یا نیاز پوست..."
              className="w-full bg-[#FAF8F5] border border-stone-200 rounded-lg pr-9 pl-8 py-2 text-xs font-sans text-stone-800 placeholder-stone-400 focus:outline-none focus:border-stone-800 focus:bg-white transition-colors"
            />
            {searchQuery && (
              <button
                type="button"
                aria-label="پاک کردن جست‌وجو"
                onClick={() => setSearchQuery('')}
                className="absolute left-2.5 top-1/2 -translate-y-1/2 text-stone-400 hover:text-black p-0.5"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          {/* Filter Dropdowns */}
          <div className="flex flex-wrap items-center gap-3 text-xs font-sans">
            {/* Skin Concern Filter */}
            <div className="flex items-center gap-1.5">
              <span className="text-stone-500 text-[11px] hidden sm:inline">نیاز پوست:</span>
              <select
                value={selectedConcern}
                onChange={(e) => setSelectedConcern(e.target.value)}
                className="bg-[#FAF8F5] border border-stone-200 rounded-lg px-3 py-2 text-xs text-stone-800 focus:outline-none focus:border-stone-800 cursor-pointer"
              >
                <option value="all">همه نیازهای پوستی</option>
                {skinConcerns.filter((c) => c !== 'all').map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>

            {/* Price Filter */}
            <div className="flex items-center gap-1.5">
              <span className="text-stone-500 text-[11px] hidden sm:inline">قیمت:</span>
              <select
                value={selectedPriceRange}
                onChange={(e) => setSelectedPriceRange(e.target.value)}
                className="bg-[#FAF8F5] border border-stone-200 rounded-lg px-3 py-2 text-xs text-stone-800 focus:outline-none focus:border-stone-800 cursor-pointer"
              >
                <option value="all">همه قیمت‌ها</option>
                <option value="under-30">زیر ۳۰ دلار</option>
                <option value="30-45">۳۰ تا ۴۵ دلار</option>
                <option value="over-45">بالای ۴۵ دلار</option>
              </select>
            </div>

            {/* Sort Selector */}
            <div className="flex items-center gap-1.5">
              <span className="text-stone-500 text-[11px] hidden sm:inline">مرتب‌سازی:</span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="bg-[#FAF8F5] border border-stone-200 rounded-lg px-3 py-2 text-xs text-stone-800 focus:outline-none focus:border-stone-800 cursor-pointer"
              >
                <option value="featured">پیشنهاد ویژه</option>
                <option value="bestsellers">ابتدا پرفروش‌ترین‌ها</option>
                <option value="price-low">قیمت: کم به زیاد</option>
                <option value="price-high">قیمت: زیاد به کم</option>
                <option value="rating">بالاترین امتیاز</option>
              </select>
            </div>

            {/* Clear Filters Button */}
            {hasActiveFilters && (
              <button
                type="button"
                onClick={handleClearFilters}
                className="text-stone-500 hover:text-black font-medium underline underline-offset-2 mr-1 text-xs"
              >
                بازنشانی
              </button>
            )}
          </div>
        </div>

        {/* Active Filters Summary Bar */}
        <div className="flex items-center justify-between text-xs font-sans text-stone-500 pt-4">
          <div>
            <span>نمایش </span>
            <span className="font-semibold text-stone-900">{toPersianDigits(filteredProducts.length)}</span>
            <span> از </span>
            <span className="font-semibold text-stone-900">{toPersianDigits(ALL_PRODUCTS.length)}</span>
            <span> محصول</span>
          </div>

          {activeCategory !== 'all' && (
            <span className="text-stone-400">
              فیلتر شده بر اساس: <strong className="text-stone-700">{activeCategoryLabel}</strong>
            </span>
          )}
        </div>
      </div>

      {/* 5. PRODUCT CATALOG GRID */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {filteredProducts.length === 0 ? (
          <div className="bg-white rounded-2xl border border-stone-200/80 p-12 text-center max-w-md mx-auto my-12">
            <SlidersHorizontal className="w-10 h-10 text-stone-400 mx-auto mb-3" />
            <h3 className="font-serif text-2xl text-stone-900 mb-2">محصولی یافت نشد</h3>
            <p className="font-sans text-xs text-stone-500 mb-6 leading-relaxed">
              محصولی مطابق با فیلترهای انتخابی شما پیدا نشد. لطفاً برخی از فیلترها را تغییر دهید یا پاک کنید.
            </p>
            <button
              type="button"
              onClick={handleClearFilters}
              className="bg-black hover:bg-stone-800 text-white font-sans text-xs px-6 py-2.5 rounded font-medium transition-colors"
            >
              پاک کردن همه فیلترها
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                isWishlisted={wishlist.has(product.id)}
                isJustAdded={addedId === product.id}
                showBrand
                onToggleWishlist={toggleWishlist}
                onQuickView={setQuickViewProduct}
                onAddToCart={handleAdd}
              />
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
