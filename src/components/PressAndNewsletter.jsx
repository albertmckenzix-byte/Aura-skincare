import React, { useState } from 'react';

export default function PressAndNewsletter() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setEmail('');
    }
  };

  return (
    <section className="w-full bg-[#FAF8F5] py-12 md:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-10 lg:gap-14">
          {/* AS SEEN IN */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6 sm:gap-8 lg:gap-10">
            <span className="font-sans text-xs font-semibold text-stone-900 whitespace-nowrap">
              بازتاب در رسانه‌ها
            </span>

            <div dir="ltr" className="flex items-center gap-7 sm:gap-9 lg:gap-10 text-stone-900">
              {/* VOGUE */}
              <span className="font-cormorant text-2xl lg:text-[26px] font-bold tracking-[0.2em] select-none hover:text-stone-600 transition-colors">
                VOGUE
              </span>

              {/* BAZAAR */}
              <span className="font-cormorant text-lg lg:text-xl font-light tracking-[0.25em] uppercase select-none hover:text-stone-600 transition-colors">
                BAZAAR
              </span>

              {/* allure */}
              <span className="font-cormorant text-xl lg:text-2xl font-normal tracking-wide lowercase select-none hover:text-stone-600 transition-colors">
                allure
              </span>

              {/* ELLE */}
              <span className="font-cormorant text-xl lg:text-2xl font-semibold tracking-[0.3em] uppercase select-none hover:text-stone-600 transition-colors">
                ELLE
              </span>
            </div>
          </div>

          {/* NEWSLETTER */}
          <div className="w-full lg:max-w-lg xl:max-w-xl">
            <h3 className="font-sans text-sm sm:text-base font-semibold text-stone-900 mb-1">
              بیایید با هم بدرخشیم
            </h3>

            <p className="font-sans text-xs sm:text-sm text-stone-500 mb-3.5">
              با عضویت در خبرنامه، ۱۵٪ تخفیف برای اولین سفارش خود دریافت کنید
            </p>

            {subscribed ? (
              <div className="text-xs font-sans text-emerald-800 bg-emerald-50 border border-emerald-200 px-4 py-3 rounded">
                از عضویت شما سپاسگزاریم! کد تخفیف ۱۵ درصدی به ایمیل شما ارسال شد.
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex items-center gap-2.5 w-full">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="ایمیل خود را وارد کنید"
                  required
                  className="flex-1 bg-white border border-stone-200 px-4 py-2.5 text-xs sm:text-sm text-stone-900 placeholder-stone-400 focus:outline-none focus:border-stone-800 rounded shadow-2xs"
                />
                <button
                  type="submit"
                  className="bg-black hover:bg-stone-800 text-white font-sans text-xs font-semibold px-6 py-2.5 transition-colors duration-150 shrink-0 select-none cursor-pointer rounded shadow-2xs"
                >
                  عضویت
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
