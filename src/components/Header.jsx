import React, { useState, useEffect, useRef } from 'react';
import { Search, User, ShoppingBag, ChevronDown, X } from 'lucide-react';
import { toPersianDigits } from '../utils/formatters';

export default function Header({
  cartCount = 0,
  onOpenCart,
  currentView = 'home',
  onNavigate = () => {},
}) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isShopDropdownOpen, setIsShopDropdownOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const dropdownTimeoutRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 15);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const shopSubCategories = [
    { label: 'مشاهده همه محصولات', categoryId: 'all' },
    { label: 'پاک‌کننده‌ها', categoryId: 'cleansers' },
    { label: 'سرم‌ها و روغن‌ها', categoryId: 'serums' },
    { label: 'مرطوب‌کننده‌ها', categoryId: 'moisturizers' },
    { label: 'ضدآفتاب و مراقبت از آفتاب', categoryId: 'sun-care' },
    { label: 'تونرها و میست‌ها', categoryId: 'toners' },
    { label: 'ماسک‌ها و لایه‌بردارها', categoryId: 'masks' },
  ];

  const handleMouseEnterShop = () => {
    if (dropdownTimeoutRef.current) clearTimeout(dropdownTimeoutRef.current);
    setIsShopDropdownOpen(true);
  };

  const handleMouseLeaveShop = () => {
    dropdownTimeoutRef.current = setTimeout(() => {
      setIsShopDropdownOpen(false);
    }, 150);
  };

  const handleShopClick = (e, categoryId = 'all') => {
    e.preventDefault();
    setIsShopDropdownOpen(false);
    onNavigate('shop', categoryId);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 w-full z-40 transition-shadow duration-300 ${
        isScrolled ? 'shadow-md shadow-stone-900/5' : 'shadow-none'
      }`}
    >
      {/* 1. ANNOUNCEMENT BAR */}
      <div className="w-full bg-[#EFEBE4] text-stone-700 text-xs py-2 px-4 sm:px-6 lg:px-8 border-b border-stone-200/60">
        <div className="max-w-7xl mx-auto flex items-center justify-between relative">
          {/* Centered Promo Messages */}
          <div className="flex-1 flex items-center justify-center text-center gap-2 md:gap-3 text-[11px] sm:text-xs font-sans">
            <span className="font-normal inline-flex items-center gap-1.5 text-stone-700">
              <span className="text-sm">🚚</span>
              <span>ارسال رایگان برای سفارش‌های بالای ۷۵ دلار</span>
            </span>

            <span className="text-stone-400 select-none">|</span>

            <span className="font-normal inline-flex items-center gap-1.5 text-stone-700">
              <span className="text-sm">🎁</span>
              <span>نمونه هدیه رایگان همراه با هر سفارش</span>
            </span>
          </div>

          {/* Region / Language Label */}
          <div className="hidden sm:flex items-center gap-1 cursor-pointer text-stone-600 hover:text-black transition-colors text-[11px] sm:text-xs font-medium">
            <span>ایران (فارسی)</span>
            <ChevronDown className="w-3 h-3 stroke-[2]" />
          </div>
        </div>
      </div>

      {/* 2. MAIN NAV */}
      <nav className="w-full bg-white border-b border-stone-200 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Start (Right in RTL): Brand Logo */}
            <div className="flex-shrink-0 flex items-center">
              <button
                type="button"
                onClick={() => onNavigate('home')}
                className="flex flex-col group text-right cursor-pointer focus:outline-none"
              >
                <span className="font-serif text-2xl sm:text-3xl font-semibold text-[#1A1A1A] leading-tight group-hover:text-stone-700 transition-colors">
                  آئورا
                </span>
                <span className="font-sans text-[10px] sm:text-[11px] font-medium text-stone-500 -mt-0.5">
                  مراقبت از پوست
                </span>
              </button>
            </div>

            {/* Center: Nav links (Desktop) */}
            <div className="hidden md:flex items-center gap-7 lg:gap-9">
              {/* SHOP with Interactive Dropdown */}
              <div
                className="relative py-6"
                onMouseEnter={handleMouseEnterShop}
                onMouseLeave={handleMouseLeaveShop}
              >
                <button
                  type="button"
                  onClick={(e) => handleShopClick(e, 'all')}
                  className={`inline-flex items-center gap-1 text-base font-medium font-nazanin transition-colors cursor-pointer focus:outline-none ${
                    currentView === 'shop'
                      ? 'text-black font-semibold border-b-2 border-black pb-0.5'
                      : 'text-stone-800 hover:text-stone-500'
                  }`}
                >
                  <span>فروشگاه</span>
                  <ChevronDown
                    className={`w-3.5 h-3.5 text-stone-500 stroke-[2] transition-transform duration-200 ${
                      isShopDropdownOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                {/* Dropdown Menu */}
                {isShopDropdownOpen && (
                  <div className="absolute left-1/2 -translate-x-1/2 top-full w-60 bg-white rounded-xl shadow-xl border border-stone-200/90 py-2.5 animate-in fade-in slide-in-from-top-1 duration-150 z-50">
                    <div className="px-4 py-1.5 border-b border-stone-100 mb-1">
                      <span className="text-[11px] font-sans text-stone-400 font-semibold block">
                        دسته‌بندی محصولات
                      </span>
                    </div>
                    {shopSubCategories.map((sub) => (
                      <button
                        key={sub.label}
                        type="button"
                        onClick={(e) => handleShopClick(e, sub.categoryId)}
                        className="w-full text-right px-4 py-2 text-xs font-sans text-stone-700 hover:bg-[#FAF8F5] hover:text-black hover:font-medium transition-colors flex items-center justify-between group cursor-pointer"
                      >
                        <span>{sub.label}</span>
                        <span className="text-stone-300 group-hover:text-stone-500 group-hover:-translate-x-0.5 transition-all text-[11px]">
                          ←
                        </span>
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Other Navigation Links */}
              <button
                type="button"
                onClick={() => {
                  onNavigate('home');
                  setTimeout(() => {
                    document.getElementById('best-sellers')?.scrollIntoView({ behavior: 'smooth' });
                  }, 100);
                }}
                className="inline-flex items-center text-base font-medium text-stone-800 hover:text-stone-500 transition-colors font-nazanin cursor-pointer focus:outline-none"
              >
                پرفروش‌ترین‌ها
              </button>

              <button
                type="button"
                onClick={() => {
                  setIsMobileMenuOpen(false);
                  onNavigate('collections', 'all');
                }}
                className={`inline-flex items-center text-base font-medium transition-colors font-nazanin cursor-pointer focus:outline-none ${
                  currentView === 'collections'
                    ? 'text-black font-semibold border-b-2 border-black pb-0.5'
                    : 'text-stone-800 hover:text-stone-500'
                }`}
              >
                مجموعه‌ها
              </button>

              <button
                type="button"
                onClick={() => {
                  setIsMobileMenuOpen(false);
                  onNavigate('about');
                }}
                className={`inline-flex items-center text-base font-medium transition-colors font-nazanin cursor-pointer focus:outline-none ${
                  currentView === 'about'
                    ? 'text-black font-semibold border-b-2 border-black pb-0.5'
                    : 'text-stone-800 hover:text-stone-500'
                }`}
              >
                درباره ما
              </button>

              <button
                type="button"
                onClick={() => {
                  onNavigate('home');
                  setTimeout(() => {
                    document.getElementById('our-promise')?.scrollIntoView({ behavior: 'smooth' });
                  }, 100);
                }}
                className="inline-flex items-center text-base font-medium text-stone-800 hover:text-stone-500 transition-colors font-nazanin cursor-pointer focus:outline-none"
              >
                تعهد ما
              </button>

              <button
                type="button"
                onClick={() => {
                  onNavigate('home');
                  setTimeout(() => {
                    document.getElementById('footer-contact')?.scrollIntoView({ behavior: 'smooth' });
                  }, 100);
                }}
                className="inline-flex items-center text-base font-medium text-stone-800 hover:text-stone-500 transition-colors font-nazanin cursor-pointer focus:outline-none"
              >
                تماس با ما
              </button>
            </div>

            {/* End (Left in RTL): Icons */}
            <div className="flex items-center gap-4 sm:gap-5 text-stone-800">
              <button
                type="button"
                aria-label="جست‌وجو"
                onClick={() => onNavigate('shop')}
                className="hover:text-stone-500 transition-colors p-1 cursor-pointer"
              >
                <Search className="w-5 h-5 stroke-[1.75]" />
              </button>

              <button
                type="button"
                aria-label="حساب کاربری"
                className="hover:text-stone-500 transition-colors p-1"
              >
                <User className="w-5 h-5 stroke-[1.75]" />
              </button>

              <button
                type="button"
                aria-label="سبد خرید"
                onClick={onOpenCart}
                className="relative hover:text-stone-500 transition-colors p-1 cursor-pointer"
              >
                <ShoppingBag className="w-5 h-5 stroke-[1.75]" />
                <span className="absolute -top-1 -left-1.5 bg-black text-white text-[10px] font-semibold w-4 h-4 rounded-full flex items-center justify-center">
                  {toPersianDigits(cartCount)}
                </span>
              </button>

              {/* Hamburger menu icon on mobile */}
              <button
                type="button"
                aria-label="منو"
                aria-expanded={isMobileMenuOpen}
                onClick={() => setIsMobileMenuOpen((prev) => !prev)}
                className="md:hidden p-1 text-stone-800 hover:text-stone-500 transition-colors focus:outline-none cursor-pointer"
              >
                {isMobileMenuOpen ? (
                  <X className="w-5 h-5 stroke-[1.75]" />
                ) : (
                  <span className="text-2xl leading-none select-none font-light">☰</span>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation Panel */}
        {isMobileMenuOpen && (
          <div className="md:hidden bg-white border-t border-stone-200 px-4 py-4 space-y-2 shadow-lg">
            <button
              type="button"
              onClick={() => {
                setIsMobileMenuOpen(false);
                onNavigate('home');
              }}
              className={`w-full text-right px-3 py-2 rounded-lg text-sm font-sans transition-colors cursor-pointer ${
                currentView === 'home' ? 'bg-[#FAF8F5] text-black font-semibold' : 'text-stone-700 hover:bg-[#FAF8F5]'
              }`}
            >
              صفحه اصلی
            </button>
            <button
              type="button"
              onClick={() => {
                setIsMobileMenuOpen(false);
                onNavigate('shop', 'all');
              }}
              className={`w-full text-right px-3 py-2 rounded-lg text-sm font-sans transition-colors cursor-pointer ${
                currentView === 'shop' ? 'bg-[#FAF8F5] text-black font-semibold' : 'text-stone-700 hover:bg-[#FAF8F5]'
              }`}
            >
              فروشگاه
            </button>
            <button
              type="button"
              onClick={() => {
                setIsMobileMenuOpen(false);
                onNavigate('collections', 'all');
              }}
              className={`w-full text-right px-3 py-2 rounded-lg text-sm font-sans transition-colors cursor-pointer ${
                currentView === 'collections' ? 'bg-[#FAF8F5] text-black font-semibold' : 'text-stone-700 hover:bg-[#FAF8F5]'
              }`}
            >
              مجموعه‌ها (برندها)
            </button>
            <button
              type="button"
              onClick={() => {
                setIsMobileMenuOpen(false);
                onNavigate('about');
              }}
              className={`w-full text-right px-3 py-2 rounded-lg text-sm font-sans transition-colors cursor-pointer ${
                currentView === 'about' ? 'bg-[#FAF8F5] text-black font-semibold' : 'text-stone-700 hover:bg-[#FAF8F5]'
              }`}
            >
              درباره ما
            </button>
            <button
              type="button"
              onClick={() => {
                setIsMobileMenuOpen(false);
                onNavigate('home');
                setTimeout(() => {
                  document.getElementById('our-promise')?.scrollIntoView({ behavior: 'smooth' });
                }, 100);
              }}
              className="w-full text-right px-3 py-2 rounded-lg text-sm font-sans text-stone-700 hover:bg-[#FAF8F5] transition-colors cursor-pointer"
            >
              تعهد ما
            </button>
            <button
              type="button"
              onClick={() => {
                setIsMobileMenuOpen(false);
                document.getElementById('footer-contact')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="w-full text-right px-3 py-2 rounded-lg text-sm font-sans text-stone-700 hover:bg-[#FAF8F5] transition-colors cursor-pointer"
            >
              تماس با ما
            </button>
          </div>
        )}
      </nav>
    </header>
  );
}
