import React from 'react';
import { Leaf, Recycle } from 'lucide-react';
import ritualImg from '../assets/images/banner-the-ritual.jpg';
import promiseWomanImg from '../assets/images/banner-our-promise-woman.jpg';

function BunnyIcon({ className = 'w-4 h-4' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M12 21a6 6 0 0 0 6-6c0-2-1.5-3.5-3-4 .5-3-1-7-3-7s-3.5 4-3 7c-1.5.5-3 2-3 4a6 6 0 0 0 6 6z" />
      <path d="M15 7c1-2 2-3 3-3s2 1.5 1 4c-.7 1.7-2 2.5-3 3" />
      <circle cx="10" cy="14" r="0.8" fill="currentColor" />
      <circle cx="14" cy="14" r="0.8" fill="currentColor" />
      <path d="M11.5 16.5a1 1 0 0 0 1 0" />
    </svg>
  );
}

export default function PromoBanners({ onNavigate = () => {} }) {
  const promises = [
    {
      icon: Leaf,
      title: 'پاک و ایمن',
      subtitle: 'بدون مواد شیمیایی مضر',
    },
    {
      icon: Recycle,
      title: 'پایدار و دوستدار طبیعت',
      subtitle: 'بسته‌بندی سازگار با محیط زیست',
    },
    {
      icon: BunnyIcon,
      title: 'بدون تست حیوانی',
      subtitle: 'هرگز روی حیوانات آزمایش نشده',
    },
  ];

  return (
    <section className="w-full bg-[#FAF8F5] py-14 md:py-18">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
          {/* START CARD ("آیین مراقبت") */}
          <div
            id="the-ritual"
            className="bg-[#EAE4DC] rounded-2xl p-6 sm:p-8 lg:p-9 flex flex-col sm:flex-row items-center justify-between gap-6 border border-stone-300/40 shadow-2xs relative overflow-hidden"
          >
            <div className="flex flex-col items-start flex-1 w-full z-10">
              <span className="font-sans text-xs font-medium text-stone-600 mb-3">
                آیین مراقبت
              </span>

              <h3 className="font-serif text-[26px] sm:text-[30px] font-normal leading-snug text-stone-900 mb-3">
                مراقبت از پوستی که
                <br />
                به یک عادت آرامش‌بخش تبدیل می‌شود.
              </h3>

              <p className="font-sans text-xs sm:text-sm text-stone-600 leading-relaxed max-w-xs mb-6">
                مراحل ساده، نتایج شگفت‌انگیز. طراحی‌شده برای همراهی بی‌دردسر در روتین روزمره شما.
              </p>

              <button
                type="button"
                onClick={() => onNavigate('shop', 'all')}
                className="font-sans text-xs font-semibold text-stone-900 underline underline-offset-4 hover:opacity-75 transition-opacity cursor-pointer focus:outline-none"
              >
                مشاهده مجموعه ←
              </button>
            </div>

            {/* Product Trio Image */}
            <div className="w-36 sm:w-44 lg:w-48 aspect-square rounded-xl overflow-hidden flex-shrink-0 shadow-sm border border-stone-300/50 bg-[#E3DDD5]">
              <img
                src={ritualImg}
                alt="مجموعه سه‌گانه محصولات گیاهی مراقبت از پوست آئورا"
                className="w-full h-full object-cover object-center"
              />
            </div>
          </div>

          {/* END CARD ("وعده ما") */}
          <div
            id="our-promise"
            className="bg-white rounded-2xl p-6 sm:p-8 lg:p-9 flex flex-col sm:flex-row items-center sm:items-start gap-6 lg:gap-8 border border-stone-200/80 shadow-2xs"
          >
            {/* Promise items */}
            <div className="flex flex-col items-start flex-1 w-full order-2 sm:order-1">
              <span className="font-sans text-xs font-medium text-stone-500 mb-4 sm:mb-5">
                وعده ما به شما
              </span>

              <div className="flex flex-col space-y-4 sm:space-y-5 w-full">
                {promises.map((item, index) => {
                  const IconComponent = item.icon;
                  return (
                    <div key={index} className="flex items-start gap-3.5">
                      <div className="w-8 h-8 rounded-full bg-stone-100 flex items-center justify-center flex-shrink-0 text-stone-800 mt-0.5">
                        <IconComponent className="w-4 h-4 stroke-[1.5]" />
                      </div>
                      <div>
                        <h4 className="font-sans text-sm font-semibold text-stone-900">
                          {item.title}
                        </h4>
                        <p className="font-sans text-xs text-stone-500 mt-0.5">
                          {item.subtitle}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Photo of Glowing Radiant Woman */}
            <div className="w-full sm:w-44 lg:w-48 aspect-[3/4] sm:aspect-square rounded-xl overflow-hidden flex-shrink-0 shadow-sm border border-stone-200/80 bg-[#FAF8F5] order-1 sm:order-2">
              <img
                src={promiseWomanImg}
                alt="مدل با پوستی درخشان و سالم"
                className="w-full h-full object-cover object-center"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
