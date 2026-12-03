import React from 'react';
import { Truck, RotateCcw, Lock } from 'lucide-react';

function InstagramIcon({ className = 'w-4 h-4' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

function PinterestIcon({ className = 'w-4 h-4' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 2a10 10 0 0 0-3.6 19.3c-.1-.8-.1-2 .1-2.9l1.4-6s-.4-.7-.4-1.8c0-1.7 1-3 2.2-3 1 0 1.5.8 1.5 1.7 0 1-.7 2.6-1 4-.3 1.2.6 2.2 1.8 2.2 2.1 0 3.8-2.3 3.8-5.5 0-2.9-2-4.9-5-4.9-3.4 0-5.4 2.6-5.4 5.3 0 1 .4 2.1.9 2.7.1.1.1.2.1.4l-.3 1.4c0 .2-.2.3-.4.2-1.3-.6-2.1-2.5-2.1-4 0-3.3 2.4-6.4 7-6.4 3.7 0 6.6 2.7 6.6 6.3 0 3.7-2.3 6.7-5.6 6.7-1.1 0-2.1-.6-2.5-1.3l-.7 2.7c-.3 1-1 2.3-1.5 3.1A10 10 0 1 0 12 2z" />
    </svg>
  );
}

function TikTokIcon({ className = 'w-4 h-4' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" />
    </svg>
  );
}

function YouTubeIcon({ className = 'w-4 h-4' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17" />
      <polygon points="10 15 15 12 10 9 10 15" fill="currentColor" />
    </svg>
  );
}

export default function Footer({ onNavigate = () => {} }) {
  const shopLinks = [
    { label: 'همه محصولات', categoryId: 'all' },
    { label: 'پرفروش‌ترین‌ها', categoryId: 'all' },
    { label: 'جدیدترین‌ها', categoryId: 'new-arrivals' },
    { label: 'ست‌ها و کیت‌ها', categoryId: 'all' },
  ];

  const collectionsLinks = [
    { label: 'همه برندها', brandId: 'all' },
    { label: 'آئورا (AURA)', brandId: 'aura' },
    { label: 'لومیر پاریس', brandId: 'lumiere' },
    { label: 'بوتانیکا کلینیکال', brandId: 'botanica' },
    { label: 'ولوت بلوم', brandId: 'velvet-bloom' },
  ];

  const aboutLinks = ['داستان ما'];
  const helpLinks = ['سوالات متداول', 'ارسال و مرجوعی', 'پیگیری سفارش', 'تماس با ما'];

  const trustBadges = [
    {
      icon: Truck,
      title: 'ارسال رایگان',
      subtitle: 'برای سفارش‌های بالای ۷۵ دلار',
    },
    {
      icon: RotateCcw,
      title: '۳۰ روز ضمانت بازگشت',
      subtitle: 'مرجوعی آسان و بی‌دردسر',
    },
    {
      icon: Lock,
      title: 'پرداخت ایمن',
      subtitle: 'پرداخت ۱۰۰٪ مطمئن و رمزنگاری‌شده',
    },
  ];

  return (
    <footer id="footer-contact" className="w-full bg-[#FAF8F5] border-t border-stone-200 text-stone-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-8">
        {/* TOP SECTION */}
        <div className="flex flex-col lg:flex-row justify-between gap-10 lg:gap-12 pb-12 border-b border-stone-200">
          {/* 5 Navigation / Content Columns */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-8 lg:gap-8 flex-1">
            {/* Column 1: Brand */}
            <div className="flex flex-col">
              <button
                type="button"
                onClick={() => onNavigate('home')}
                className="flex flex-col leading-tight mb-3 text-right cursor-pointer focus:outline-none"
              >
                <span className="font-serif text-2xl font-semibold text-[#1A1A1A]">
                  آئورا
                </span>
                <span className="font-sans text-[10px] font-medium text-stone-500 -mt-0.5">
                  مراقبت از پوست
                </span>
              </button>

              <p className="font-sans text-xs text-stone-600 leading-relaxed mb-5 max-w-xs">
                مراقبت از پوست پیشرفته، ساخته‌شده از ترکیبات پاک گیاهی و با پشتوانه علمی.
              </p>

              {/* Social icons */}
              <div className="flex items-center gap-3 text-stone-500">
                <a
                  href="#instagram"
                  aria-label="اینستاگرام"
                  className="w-8 h-8 rounded-full border border-stone-200 flex items-center justify-center hover:text-black hover:border-black transition-colors"
                >
                  <InstagramIcon className="w-3.5 h-3.5" />
                </a>
                <a
                  href="#pinterest"
                  aria-label="پینترست"
                  className="w-8 h-8 rounded-full border border-stone-200 flex items-center justify-center hover:text-black hover:border-black transition-colors"
                >
                  <PinterestIcon className="w-3.5 h-3.5" />
                </a>
                <a
                  href="#tiktok"
                  aria-label="تیک‌تاک"
                  className="w-8 h-8 rounded-full border border-stone-200 flex items-center justify-center hover:text-black hover:border-black transition-colors"
                >
                  <TikTokIcon className="w-3.5 h-3.5" />
                </a>
                <a
                  href="#youtube"
                  aria-label="یوتیوب"
                  className="w-8 h-8 rounded-full border border-stone-200 flex items-center justify-center hover:text-black hover:border-black transition-colors"
                >
                  <YouTubeIcon className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

            {/* Column 2: SHOP */}
            <div>
              <h4 className="font-sans text-xs font-semibold text-stone-900 mb-4">
                فروشگاه
              </h4>
              <ul className="space-y-2.5">
                {shopLinks.map((item) => (
                  <li key={item.label}>
                    <button
                      type="button"
                      onClick={() => onNavigate('shop', item.categoryId)}
                      className="font-sans text-xs text-stone-600 hover:text-black transition-colors text-right cursor-pointer"
                    >
                      {item.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 3: COLLECTIONS */}
            <div>
              <h4 className="font-sans text-xs font-semibold text-stone-900 mb-4">
                مجموعه‌ها
              </h4>
              <ul className="space-y-2.5">
                {collectionsLinks.map((item) => (
                  <li key={item.label}>
                    <button
                      type="button"
                      onClick={() => onNavigate('collections', item.brandId)}
                      className="font-sans text-xs text-stone-600 hover:text-black transition-colors text-right cursor-pointer"
                    >
                      {item.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 4: ABOUT */}
            <div>
              <h4 className="font-sans text-xs font-semibold text-stone-900 mb-4">
                درباره ما
              </h4>
              <ul className="space-y-2.5">
                {aboutLinks.map((link) => (
                  <li key={link}>
                    <button
                      type="button"
                      onClick={() => onNavigate('about')}
                      className="font-sans text-xs text-stone-600 hover:text-black transition-colors text-right cursor-pointer"
                    >
                      {link}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 5: HELP */}
            <div>
              <h4 className="font-sans text-xs font-semibold text-stone-900 mb-4">
                راهنما و پشتیبانی
              </h4>
              <ul className="space-y-2.5">
                {helpLinks.map((link) => (
                  <li key={link}>
                    <a
                      href="#help"
                      className="font-sans text-xs text-stone-600 hover:text-black transition-colors"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* TRUST BADGES */}
          <div className="lg:w-64 flex flex-col justify-center space-y-5 lg:pr-8 lg:border-r lg:border-stone-200">
            {trustBadges.map((badge, index) => {
              const IconComponent = badge.icon;
              return (
                <div key={index} className="flex items-center gap-3.5">
                  <div className="w-9 h-9 rounded-full bg-white border border-stone-200 flex items-center justify-center flex-shrink-0 text-stone-800 shadow-2xs">
                    <IconComponent className="w-4 h-4 stroke-[1.75]" />
                  </div>
                  <div>
                    <h5 className="font-sans text-xs font-semibold text-stone-900 leading-tight">
                      {badge.title}
                    </h5>
                    <p className="font-sans text-xs text-stone-500 mt-0.5">
                      {badge.subtitle}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* BOTTOM BAR */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-stone-400 font-sans">
          <p>© ۱۴۰۵ آئورا اسکین‌کر. تمامی حقوق محفوظ است.</p>
          <div className="flex items-center gap-2">
            <a href="#terms" className="hover:text-stone-600 transition-colors">
              شرایط استفاده
            </a>
            <span>|</span>
            <a href="#privacy" className="hover:text-stone-600 transition-colors">
              حریم خصوصی
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
