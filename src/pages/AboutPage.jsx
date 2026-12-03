import React, { useState } from 'react';
import {
  ArrowRight,
  Leaf,
  FlaskConical,
  Recycle,
  ShieldCheck,
  Sparkles,
  Droplet,
  CheckCircle2,
} from 'lucide-react';
import botanicalImg from '../assets/images/newsletter-botanical.jpg';
import ritualImg from '../assets/images/banner-the-ritual.jpg';
import promiseWomanImg from '../assets/images/banner-our-promise-woman.jpg';
import heroProductsImg from '../assets/images/hero-products.jpg';
import { toPersianDigits } from '../utils/formatters';

const STATS = [
  { value: '۹۸٪', label: 'ترکیبات با منشأ طبیعی و گیاهی' },
  { value: '۱۰۰٪', label: 'بدون تست حیوانی و وگان' },
  { value: '+۴۵,۰۰۰', label: 'همراه روزانه در روتین مراقبت' },
  { value: '۳۰ روز', label: 'ضمانت رضایت و بازگشت وجه' },
];

const CORE_PILLARS = [
  {
    icon: Leaf,
    title: 'خلوص گیاهی',
    description:
      'عصاره‌های سردفشرده گل رز، بابونه، چای سبز و روغن‌های گیاهی خالص که بدون تغییر ساختار طبیعی تغذیه‌رسانی می‌کنند.',
  },
  {
    icon: FlaskConical,
    title: 'پشتوانه بالینی',
    description:
      'هر فرمولاسیون با دوزهای دقیق و اثبات‌شده در آزمایشگاه‌های تخصصی و زیر نظر متخصصان پوست تست و تأیید می‌شود.',
  },
  {
    icon: Recycle,
    title: 'بسته‌بندی پایدار',
    description:
      'استفاده از شیشه‌های قابل بازیافت، جوهرهای گیاهی و کارتن‌های بدون پلاستیک برای حفظ تعادل طبیعت.',
  },
  {
    icon: ShieldCheck,
    title: 'شفافیت کامل',
    description:
      'فهرست شفاف تمامی ترکیبات فعال و درصد مؤثر آن‌ها؛ بدون عطرهای مصنوعی، پارابن، سولفات و سیلیکون.',
  },
];

const SIGNATURE_INGREDIENTS = [
  {
    id: 'vitamin-c',
    name: 'ویتامین C پایدار',
    latin: 'Ascorbyl Glucoside',
    origin: 'تخمیر زیستی مرکبات',
    concentration: '۱۵٪',
    benefit: 'شفاف‌سازی لک‌های تیره، افزایش درخشندگی و محافظت آنتی‌اکسیدانی در برابر رادیکال‌های آزاد.',
    category: 'serums',
  },
  {
    id: 'niacinamide',
    name: 'نیاسینامید خالص',
    latin: 'Vitamin B3',
    origin: 'خلوص دارویی آزمایشگاهی',
    concentration: '۵٪',
    benefit: 'تنظیم ترشح چربی، جمع‌کردن ظاهر منافذ و تقویت سد دفاعی پوست‌های مستعد حساسیت.',
    category: 'toners',
  },
  {
    id: 'hyaluronic',
    name: 'هیالورونیک اسید سه‌گانه',
    latin: 'Multi-Molecular HA',
    origin: 'تخمیر گیاهی زیستی',
    concentration: '۲٪',
    benefit: 'آبرسانی در سه لایه سطحی و عمقی پوست برای حفظ طراوت، نرمی و کاهش خطوط کم‌آبی.',
    category: 'moisturizers',
  },
  {
    id: 'squalane',
    name: 'اسکوالن زیتون',
    latin: 'Plant-Derived Squalane',
    origin: 'عصاره‌گیری از زیتون مدیترانه‌ای',
    concentration: '۱۰٪',
    benefit: 'بافت فوق‌العاده سبک و هم‌ساز با چربی طبیعی پوست، قفل‌کننده رطوبت بدون ایجاد سنگینی.',
    category: 'cleansers',
  },
];

const JOURNEY_STEPS = [
  {
    year: '۱۳۹۹',
    title: 'شروع در آزمایشگاه کوچک گیاه‌شناسی',
    description:
      'ایده آئورا از یک پرسش ساده شکل گرفت: چرا محصولات مؤثر مراقبت از پوست باید پیچیده یا سرشار از ترکیبات تحریک‌کننده باشند؟',
  },
  {
    year: '۱۴۰۱',
    title: 'تولد اولین مجموعه پنج‌گانه آئورا',
    description:
      'پس از دو سال آزمایش بالینی و بررسی بیش از ۱۲۰ فرمول، اولین روتین کامل پنج‌مرحله‌ای برای پوست‌های حساس معرفی شد.',
  },
  {
    year: '۱۴۰۵',
    title: 'استاندارد مراقبت پاک و پایدار',
    description:
      'امروز آئورا با بیش از ۱۵ فرمول گیاهی-علمی و بسته‌بندی ۱۰۰٪ بازیافت‌پذیر، همراه روزانه هزاران روتین آرامش‌بخش است.',
  },
];

const EXCLUDED_LIST = [
  'پارابن‌ها و نگهدارنده‌های آزادکننده فرمالدئید',
  'سولفات‌های خشن (SLS / SLES)',
  'عطرها و رنگ‌های مصنوعی تحریک‌کننده',
  'روغن‌های معدنی و سیلیکون‌های سنگین',
];

export default function AboutPage({ onNavigateHome, onNavigateShop }) {
  const [activeIngredientId, setActiveIngredientId] = useState(SIGNATURE_INGREDIENTS[0].id);

  const activeIngredient =
    SIGNATURE_INGREDIENTS.find((item) => item.id === activeIngredientId) || SIGNATURE_INGREDIENTS[0];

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
            <span className="text-stone-900 font-semibold">درباره ما</span>
          </div>

          <span className="hidden sm:inline text-stone-400">
            داستان، فلسفه و علم خالص گیاه‌شناسی
          </span>
        </div>
      </div>

      {/* 2. EDITORIAL HERO */}
      <section className="w-full bg-[#FAF8F5] py-14 md:py-20 border-b border-stone-200/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-14 items-center">
            {/* Story Copy */}
            <div className="md:col-span-6 flex flex-col items-start space-y-5">
              <span className="font-sans text-xs font-medium text-[#9A8C7E]">
                داستان آئورا
              </span>

              <h1 className="font-serif text-3xl sm:text-4xl lg:text-[46px] font-light leading-[1.3] text-stone-900">
                زیبایی آرام؛
                <br />
                در تلاقی خلوص طبیعت و دقت علم.
              </h1>

              <p className="font-sans text-sm text-[#6B6B6B] leading-relaxed max-w-lg">
                آئورا با یک باور روشن متولد شد: مراقبت از پوست نباید پیچیده، پرهیاهو یا سرشار از ترکیبات تند شیمیایی باشد. ما عصاره‌های ناب گیاهی را با مواد فعال تأییدشده بالینی ترکیب می‌کنیم تا روتین روزانه شما به لحظه‌ای آرامش‌بخش و نتیجه‌بخش تبدیل شود.
              </p>

              <p className="font-sans text-xs sm:text-sm text-stone-500 leading-relaxed max-w-lg">
                هر شیشه محصول آئورا نتیجه ماه‌ها پژوهش در آزمایشگاه‌های تخصصی است؛ با تمرکز بر تقویت سد دفاعی پوست، حفظ تعادل طبیعی و احترام به محیط زیست.
              </p>

              <div className="pt-2 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => onNavigateShop('all')}
                  className="inline-flex items-center justify-center bg-black hover:bg-stone-800 text-white font-sans text-xs font-semibold py-3 px-6 rounded transition-colors duration-200 shadow-sm cursor-pointer"
                >
                  مشاهده محصولات ←
                </button>
                <a
                  href="#our-values"
                  className="inline-flex items-center justify-center bg-white hover:bg-stone-50 text-stone-800 border border-stone-300 hover:border-stone-800 font-sans text-xs font-medium py-3 px-5 rounded transition-colors duration-200"
                >
                  ارزش‌های آئورا
                </a>
              </div>
            </div>

            {/* Editorial Visual */}
            <div className="md:col-span-6 relative">
              <div className="rounded-2xl overflow-hidden shadow-sm border border-stone-200/70 bg-[#F5F2EC] aspect-[4/3]">
                <img
                  src={botanicalImg}
                  alt="ترکیبات گیاهی و آزمایشگاهی در ساخت محصولات آئورا"
                  className="w-full h-full object-cover object-center block"
                />
              </div>

              {/* Floating minimal badge */}
              <div className="mt-4 sm:mt-0 sm:absolute sm:bottom-5 sm:right-5 bg-white/95 backdrop-blur-sm border border-stone-200/80 rounded-xl px-4 py-3 shadow-sm flex items-center gap-3 max-w-xs">
                <div className="w-8 h-8 rounded-full bg-[#EAE4DC] flex items-center justify-center flex-shrink-0 text-stone-800">
                  <Sparkles className="w-4 h-4 stroke-[1.5]" />
                </div>
                <div>
                  <p className="font-sans text-xs font-semibold text-stone-900">
                    فرمولاسیون پاک و وگان
                  </p>
                  <p className="font-sans text-[11px] text-stone-500 mt-0.5">
                    ساخته‌شده با عشق برای پوست‌های حساس
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. STATS STRIP */}
      <section className="w-full bg-white border-b border-stone-200/80 py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            {STATS.map((stat) => (
              <div
                key={stat.label}
                className="flex flex-col items-center text-center px-3 py-2"
              >
                <span className="font-serif text-3xl sm:text-4xl font-light text-stone-900">
                  {toPersianDigits(stat.value)}
                </span>
                <span className="font-sans text-xs text-stone-500 mt-2 leading-relaxed">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. PHILOSOPHY & CLEAN PROMISE (2-COLUMN EDITORIAL CARDS) */}
      <section className="w-full bg-[#FAF8F5] py-14 md:py-18">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
            {/* Warm Beige Card */}
            <div className="bg-[#EAE4DC] rounded-2xl p-6 sm:p-8 lg:p-10 flex flex-col justify-between gap-6 border border-stone-300/40 shadow-2xs">
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
                <div className="flex-1 space-y-3">
                  <span className="font-sans text-xs font-medium text-stone-600 block">
                    آیین مراقبت روزانه
                  </span>
                  <h2 className="font-serif text-2xl sm:text-[28px] font-normal leading-snug text-stone-900">
                    سادگی آگاهانه،
                    <br />
                    به‌جای روتین‌های شلوغ.
                  </h2>
                  <p className="font-sans text-xs sm:text-sm text-stone-600 leading-relaxed">
                    ما به جای ده‌ها مرحله غیرضروری، روی چند محصول کلیدی با ترکیبات چندمنظوره تمرکز می‌کنیم تا پوست شما فرصت تنفس، ترمیم و درخشش واقعی داشته باشد.
                  </p>
                </div>

                <div className="w-full sm:w-40 aspect-square rounded-xl overflow-hidden flex-shrink-0 shadow-sm border border-stone-300/50 bg-[#E3DDD5]">
                  <img
                    src={ritualImg}
                    alt="ست سه‌گانه آیین مراقبت آئورا"
                    className="w-full h-full object-cover object-center"
                  />
                </div>
              </div>

              <div className="pt-4 border-t border-stone-300/60 flex items-center justify-between text-xs font-sans">
                <span className="text-stone-700 font-medium">پاک‌کننده، سرم، مرطوب‌کننده</span>
                <button
                  type="button"
                  onClick={() => onNavigateShop('all')}
                  className="font-semibold text-stone-900 underline underline-offset-4 hover:opacity-75 transition-opacity cursor-pointer"
                >
                  ساخت روتین شما ←
                </button>
              </div>
            </div>

            {/* White Clean Promise Card */}
            <div className="bg-white rounded-2xl p-6 sm:p-8 lg:p-10 flex flex-col justify-between gap-6 border border-stone-200/80 shadow-2xs">
              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6">
                <div className="w-full sm:w-40 aspect-[3/4] sm:aspect-square rounded-xl overflow-hidden flex-shrink-0 shadow-sm border border-stone-200/80 bg-[#FAF8F5]">
                  <img
                    src={promiseWomanImg}
                    alt="پوست سالم و شفاف با محصولات آئورا"
                    className="w-full h-full object-cover object-center"
                  />
                </div>

                <div className="flex-1 space-y-3">
                  <span className="font-sans text-xs font-medium text-[#9A8C7E] block">
                    خط قرمزهای ما
                  </span>
                  <h2 className="font-serif text-2xl sm:text-[28px] font-normal leading-snug text-stone-900">
                    آنچه هرگز در آئورا
                    <br />
                    نخواهید یافت.
                  </h2>
                  <ul className="space-y-2 pt-1">
                    {EXCLUDED_LIST.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2 font-sans text-xs text-stone-600 leading-relaxed"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5 text-stone-800 flex-shrink-0 mt-0.5 stroke-[1.75]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. CORE VALUES */}
      <section id="our-values" className="w-full py-12 md:py-16 border-t border-stone-200/70 bg-[#FAF8F5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12 space-y-2">
            <span className="font-sans text-xs font-medium text-[#9A8C7E] block">
              چهار ستون اصلی
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-light text-stone-900">
              اصولی که هر فرمول بر پایه آن ساخته می‌شود
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {CORE_PILLARS.map((pillar) => {
              const IconComponent = pillar.icon;
              return (
                <div
                  key={pillar.title}
                  className="bg-white rounded-2xl p-6 border border-stone-200/80 shadow-2xs hover:shadow-sm transition-shadow flex flex-col items-start"
                >
                  <div className="w-10 h-10 rounded-full bg-[#FAF8F5] border border-stone-200/90 flex items-center justify-center text-stone-800 mb-4">
                    <IconComponent className="w-4 h-4 stroke-[1.5]" />
                  </div>
                  <h3 className="font-sans text-sm font-semibold text-stone-900 mb-2">
                    {pillar.title}
                  </h3>
                  <p className="font-sans text-xs text-stone-600 leading-relaxed">
                    {pillar.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. INTERACTIVE SIGNATURE INGREDIENTS */}
      <section className="w-full py-14 md:py-18 bg-white border-y border-stone-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-5 space-y-4">
              <span className="font-sans text-xs font-medium text-[#9A8C7E] block">
                شفافیت آزمایشگاهی
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl font-light text-stone-900 leading-snug">
                ترکیبات شاخص و مؤثر در قلب محصولات ما
              </h2>
              <p className="font-sans text-xs sm:text-sm text-stone-600 leading-relaxed">
                هر ماده فعال را بر اساس خلوص، زیست‌سازگاری و شواهد بالینی انتخاب می‌کنیم. روی هر ترکیب کلیک کنید تا نقش آن را در سلامت پوست ببینید.
              </p>

              {/* Ingredient Selector Pills */}
              <div className="flex flex-wrap gap-2 pt-2">
                {SIGNATURE_INGREDIENTS.map((item) => {
                  const isActive = item.id === activeIngredientId;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setActiveIngredientId(item.id)}
                      className={`font-sans text-xs px-4 py-2 rounded-full transition-all cursor-pointer ${
                        isActive
                          ? 'bg-black text-white font-medium shadow-xs'
                          : 'bg-[#FAF8F5] text-stone-700 border border-stone-200 hover:border-stone-400'
                      }`}
                    >
                      {item.name}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Active Ingredient Card */}
            <div className="lg:col-span-7">
              <div className="bg-[#FAF8F5] rounded-2xl p-6 sm:p-8 border border-stone-200/80 flex flex-col sm:flex-row items-center gap-6">
                <div className="w-full sm:w-44 aspect-square rounded-xl overflow-hidden flex-shrink-0 bg-[#F5F2EC] border border-stone-200/70">
                  <img
                    src={heroProductsImg}
                    alt={activeIngredient.name}
                    className="w-full h-full object-cover object-center"
                  />
                </div>

                <div className="flex-1 w-full space-y-3">
                  <div className="flex items-center justify-between gap-2 flex-wrap">
                    <div>
                      <h3 className="font-serif text-2xl font-normal text-stone-900">
                        {activeIngredient.name}
                      </h3>
                      <span dir="ltr" className="font-cormorant text-sm text-stone-500 italic block">
                        {activeIngredient.latin}
                      </span>
                    </div>

                    <span className="bg-white border border-stone-200 text-stone-900 font-sans text-xs font-semibold px-3 py-1 rounded-full inline-flex items-center gap-1.5">
                      <Droplet className="w-3.5 h-3.5 text-[#9A8C7E] stroke-[1.75]" />
                      غلظت استاندارد: {toPersianDigits(activeIngredient.concentration)}
                    </span>
                  </div>

                  <p className="font-sans text-xs text-stone-500">
                    <span className="font-semibold text-stone-700">منشأ: </span>
                    {activeIngredient.origin}
                  </p>

                  <p className="font-sans text-xs sm:text-sm text-stone-700 leading-relaxed">
                    {activeIngredient.benefit}
                  </p>

                  <div className="pt-2">
                    <button
                      type="button"
                      onClick={() => onNavigateShop(activeIngredient.category)}
                      className="font-sans text-xs font-semibold text-stone-900 underline underline-offset-4 hover:opacity-75 transition-opacity cursor-pointer"
                    >
                      مشاهده محصولات حاوی این ترکیب ←
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. BRAND JOURNEY TIMELINE */}
      <section className="w-full py-14 md:py-18 bg-[#FAF8F5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-xl mx-auto mb-12 space-y-2">
            <span className="font-sans text-xs font-medium text-[#9A8C7E] block">
              مسیر ما
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-light text-stone-900">
              از ایده اولیه تا همراه روزانه شما
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {JOURNEY_STEPS.map((step) => (
              <div
                key={step.year}
                className="bg-white rounded-2xl p-6 sm:p-7 border border-stone-200/80 shadow-2xs flex flex-col justify-between"
              >
                <div>
                  <span className="inline-block font-serif text-2xl font-normal text-[#9A8C7E] mb-3">
                    {toPersianDigits(step.year)}
                  </span>
                  <h3 className="font-sans text-sm font-semibold text-stone-900 mb-2">
                    {step.title}
                  </h3>
                  <p className="font-sans text-xs text-stone-600 leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. MANIFESTO QUOTE & BOTTOM CTA */}
      <section className="w-full pt-4 pb-6 bg-[#FAF8F5]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-[#EAE4DC] rounded-2xl px-6 py-10 sm:px-12 sm:py-14 text-center border border-stone-300/40 shadow-2xs space-y-5">
            <span className="font-sans text-xs font-medium text-stone-600 block">
              بیانیه آئورا
            </span>

            <blockquote className="font-serif text-2xl sm:text-3xl font-light text-stone-900 leading-relaxed max-w-3xl mx-auto">
              «پوست سالم حاصل هجوم ترکیبات خشن نیست؛ نتیجه احترام مداوم، انتخاب‌های پاک و آیینی است که هر روز با آرامش تکرار می‌شود.»
            </blockquote>

            <p className="font-sans text-xs text-stone-600">
              — تیم پژوهش و فرمولاسیون آئورا
            </p>

            <div className="pt-3 flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => onNavigateShop('all')}
                className="bg-black hover:bg-stone-800 text-white font-sans text-xs font-semibold py-3 px-7 rounded transition-colors shadow-sm cursor-pointer"
              >
                کاوش در فروشگاه آئورا ←
              </button>
              <button
                type="button"
                onClick={onNavigateHome}
                className="bg-white/90 hover:bg-white text-stone-800 border border-stone-300 hover:border-stone-800 font-sans text-xs font-medium py-3 px-6 rounded transition-colors cursor-pointer"
              >
                بازگشت به صفحه اصلی
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

