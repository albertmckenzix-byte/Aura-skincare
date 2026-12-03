import React from 'react';
import { Leaf, FlaskConical, Droplet } from 'lucide-react';
import heroProductsImg from '../assets/images/hero-products.jpg';

export default function Hero({ onNavigate = () => {} }) {
  const trustBadges = [
    {
      icon: Leaf,
      line1: 'ترکیبات',
      line2: 'پاک و طبیعی',
    },
    {
      icon: FlaskConical,
      line1: 'تأیید شده',
      line2: 'در آزمایشگاه بالینی',
    },
    {
      icon: Droplet,
      line1: 'مناسب برای',
      line2: 'پوست‌های حساس',
    },
  ];

  return (
    <section className="w-full bg-[#FAF8F5] py-14 md:py-20 border-b border-stone-200/60 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* START COLUMN (Right in RTL) */}
          <div className="md:col-span-5 flex flex-col items-start space-y-6 lg:space-y-7">
            {/* Eyebrow */}
            <span className="font-sans text-xs font-medium text-[#9A8C7E]">
              درخشش طبیعی پوست
            </span>

            {/* Headline */}
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-[50px] font-light leading-[1.25] text-stone-900">
              ترکیبات خالص.
              <br />
              نتایج ملموس.
            </h1>

            {/* Body copy */}
            <p className="font-sans text-sm text-[#6B6B6B] max-w-sm leading-relaxed">
              محصولات مراقبت از پوست با فرمولاسیون دقیق که پوست شما را تغذیه، محافظت و درخشش طبیعی آن را دوچندان می‌کنند.
            </p>

            {/* CTA Button */}
            <div>
              <button
                type="button"
                onClick={() => onNavigate('shop')}
                className="inline-flex items-center justify-center bg-black hover:bg-stone-800 text-white font-sans text-xs font-semibold py-3 px-6 rounded transition-colors duration-200 shadow-sm cursor-pointer"
              >
                مشاهده محصولات ←
              </button>
            </div>

            {/* Trust Badges */}
            <div className="pt-6 sm:pt-7 border-t border-stone-200/80 w-full grid grid-cols-3 gap-2 sm:gap-4">
              {trustBadges.map((badge, index) => {
                const IconComponent = badge.icon;
                return (
                  <div key={index} className="flex flex-col sm:flex-row items-start sm:items-center gap-2 sm:gap-2.5">
                    <div className="w-7 h-7 rounded-full bg-white/90 border border-stone-200/90 flex items-center justify-center flex-shrink-0 text-stone-700 shadow-2xs">
                      <IconComponent className="w-3.5 h-3.5 stroke-[1.5]" />
                    </div>
                    <div className="text-[10px] sm:text-[11px] font-sans text-stone-700 font-medium leading-snug">
                      <div>{badge.line1}</div>
                      <div>{badge.line2}</div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* END COLUMN (Left in RTL) - Authentic Hero Skincare Composition */}
          <div className="md:col-span-7 flex justify-center md:justify-end w-full">
            <div className="w-full max-w-lg lg:max-w-xl rounded-2xl overflow-hidden shadow-sm border border-stone-200/60 bg-[#F5F2EC]">
              <img
                src={heroProductsImg}
                alt="مجموعه محصولات گیاهی مراقبت از پوست آئورا روی پایه سنگی"
                className="w-full h-auto object-cover object-center block"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
