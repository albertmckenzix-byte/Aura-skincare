import React, { useState } from 'react';
import {
  ArrowRight,
  Lock,
  ShieldCheck,
  RotateCcw,
  Truck,
  Gift,
  Tag,
  CheckCircle2,
  Trash2,
  CreditCard,
  Wallet,
  Banknote,
  ShoppingBag,
} from 'lucide-react';
import { formatPrice, toPersianDigits } from '../utils/formatters';

const FREE_SAMPLES = [
  { id: 'sample-vitc', name: 'نمونه سرم ویتامین C درخشان‌کننده (۵ میل)' },
  { id: 'sample-barrier', name: 'نمونه کرم ترمیم‌کننده سد پوستی (۵ میل)' },
  { id: 'sample-spf', name: 'نمونه ضدآفتاب مینرال SPF 50 (۵ میل)' },
];

const PAYMENT_METHODS = [
  {
    id: 'online',
    title: 'پرداخت آنلاین بانکی',
    subtitle: 'درگاه امن شتاب با تمامی کارت‌های بانکی',
    icon: CreditCard,
  },
  {
    id: 'installment',
    title: 'پرداخت اقساطی (۴ قسط)',
    subtitle: 'بدون کارمزد و ضامن با اعتبار آئورا',
    icon: Wallet,
  },
  {
    id: 'cod',
    title: 'پرداخت در محل',
    subtitle: 'ویژه سفارش‌های شهر تهران هنگام تحویل',
    icon: Banknote,
  },
];

const PROMO_CODES = {
  AURA15: { rate: 0.15, label: '۱۵٪ تخفیف خوش‌آمدگویی خبرنامه' },
  GLOW10: { rate: 0.1, label: '۱۰٪ تخفیف ویژه مراقبت از پوست' },
};

function generateOrderNumber() {
  const suffix = 1000 + (Date.now() % 9000);
  return `AUR-${toPersianDigits(1405)}-${toPersianDigits(suffix)}`;
}

export default function CheckoutPage({
  cartItems = [],
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
  onNavigateHome,
  onNavigateShop,
}) {
  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    email: '',
    province: 'تهران',
    city: 'تهران',
    address: '',
    postalCode: '',
    notes: '',
  });
  const [errors, setErrors] = useState({});
  const [shippingMethod, setShippingMethod] = useState('standard'); // 'standard' | 'express'
  const [selectedSample, setSelectedSample] = useState(FREE_SAMPLES[0].id);
  const [paymentMethod, setPaymentMethod] = useState('online');

  const [promoInput, setPromoInput] = useState('');
  const [appliedPromo, setAppliedPromo] = useState(null);
  const [promoMessage, setPromoMessage] = useState(null);

  const [completedOrder, setCompletedOrder] = useState(null);

  const subtotal = cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const freeShippingThreshold = 75.0;
  const standardShippingFee = subtotal >= freeShippingThreshold ? 0 : 5.0;
  const shippingCost = shippingMethod === 'express' ? 8.0 : standardShippingFee;
  const discountAmount = appliedPromo ? Number((subtotal * appliedPromo.rate).toFixed(2)) : 0;
  const finalTotal = Math.max(0, subtotal - discountAmount + shippingCost);

  const handleFieldChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleApplyPromo = (e) => {
    e.preventDefault();
    const code = promoInput.trim().toUpperCase();
    if (!code) return;

    if (PROMO_CODES[code]) {
      setAppliedPromo({ code, ...PROMO_CODES[code] });
      setPromoMessage({ type: 'success', text: `کد ${code} با موفقیت اعمال شد (${PROMO_CODES[code].label}).` });
    } else {
      setPromoMessage({ type: 'error', text: 'کد تخفیف واردشده معتبر نیست. (کد قابل استفاده: AURA15)' });
    }
  };

  const handleRemovePromo = () => {
    setAppliedPromo(null);
    setPromoInput('');
    setPromoMessage(null);
  };

  const validateForm = () => {
    const nextErrors = {};
    if (!formData.fullName.trim()) nextErrors.fullName = 'لطفاً نام و نام خانوادگی را وارد کنید.';
    if (!formData.phone.trim() || formData.phone.trim().length < 10) {
      nextErrors.phone = 'لطفاً شماره موبایل معتبر وارد کنید.';
    }
    if (!formData.city.trim()) nextErrors.city = 'لطفاً نام شهر را وارد کنید.';
    if (!formData.address.trim() || formData.address.trim().length < 8) {
      nextErrors.address = 'لطفاً نشانی دقیق پستی را وارد کنید.';
    }
    if (!formData.postalCode.trim() || formData.postalCode.trim().length < 10) {
      nextErrors.postalCode = 'کد پستی باید حداقل ۱۰ رقم باشد.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmitOrder = (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    const chosenSample = FREE_SAMPLES.find((s) => s.id === selectedSample) || FREE_SAMPLES[0];
    const chosenPayment = PAYMENT_METHODS.find((p) => p.id === paymentMethod) || PAYMENT_METHODS[0];
    const orderNumber = generateOrderNumber();

    setCompletedOrder({
      orderNumber,
      customerName: formData.fullName,
      phone: formData.phone,
      address: `${formData.province}، ${formData.city}، ${formData.address}`,
      shippingLabel: shippingMethod === 'express' ? 'ارسال اکسپرس ویژه' : 'ارسال استاندارد',
      paymentLabel: chosenPayment.title,
      sampleName: chosenSample.name,
      items: [...cartItems],
      subtotal,
      discountAmount,
      shippingCost,
      finalTotal,
    });

    if (onClearCart) {
      onClearCart();
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // ORDER SUCCESS STATE
  if (completedOrder) {
    return (
      <div className="w-full bg-[#FAF8F5] py-14 md:py-20">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-2xl border border-stone-200/80 p-6 sm:p-10 shadow-sm text-center space-y-6">
            <div className="w-14 h-14 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-7 h-7 stroke-[1.75]" />
            </div>

            <div className="space-y-2">
              <span className="font-sans text-xs font-medium text-[#9A8C7E] block">
                ثبت موفق سفارش
              </span>
              <h1 className="font-serif text-3xl sm:text-4xl font-light text-stone-900">
                سپاسگزاریم، {completedOrder.customerName} عزیز
              </h1>
              <p className="font-sans text-xs sm:text-sm text-stone-600 leading-relaxed max-w-lg mx-auto">
                سفارش شما با کد پیگیری{' '}
                <strong dir="ltr" className="text-stone-900 font-semibold">
                  {completedOrder.orderNumber}
                </strong>{' '}
                ثبت شد و در حال آماده‌سازی با بسته‌بندی دوستدار طبیعت آئورا است.
              </p>
            </div>

            <div className="bg-[#FAF8F5] rounded-xl border border-stone-200/80 p-5 text-right space-y-3 text-xs font-sans">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pb-3 border-b border-stone-200/80">
                <div>
                  <span className="text-stone-400 block mb-0.5">نشانی تحویل</span>
                  <span className="text-stone-800 font-medium">{completedOrder.address}</span>
                </div>
                <div>
                  <span className="text-stone-400 block mb-0.5">روش ارسال و پرداخت</span>
                  <span className="text-stone-800 font-medium">
                    {completedOrder.shippingLabel} • {completedOrder.paymentLabel}
                  </span>
                </div>
              </div>

              <div>
                <span className="text-stone-400 block mb-1.5">اقلام سفارش</span>
                <div className="space-y-1.5">
                  {completedOrder.items.map((item) => (
                    <div key={item.id} className="flex justify-between text-stone-700">
                      <span>
                        {item.name} × {toPersianDigits(item.quantity)}
                      </span>
                      <span className="font-medium text-stone-900">
                        {formatPrice(item.price * item.quantity)}
                      </span>
                    </div>
                  ))}
                  <div className="flex justify-between text-emerald-700">
                    <span>هدیه همراه: {completedOrder.sampleName}</span>
                    <span className="font-medium">رایگان</span>
                  </div>
                </div>
              </div>

              <div className="pt-3 border-t border-stone-200/80 flex justify-between text-sm font-semibold text-stone-900">
                <span>مبلغ نهایی</span>
                <span>{formatPrice(completedOrder.finalTotal)}</span>
              </div>
            </div>

            <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={onNavigateShop}
                className="bg-black hover:bg-stone-800 text-white font-sans text-xs font-semibold py-3 px-6 rounded transition-colors cursor-pointer"
              >
                ادامه خرید در فروشگاه ←
              </button>
              <button
                type="button"
                onClick={onNavigateHome}
                className="bg-white hover:bg-stone-50 text-stone-800 border border-stone-300 font-sans text-xs font-medium py-3 px-6 rounded transition-colors cursor-pointer"
              >
                بازگشت به صفحه اصلی
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // EMPTY CART STATE
  if (cartItems.length === 0) {
    return (
      <div className="w-full bg-[#FAF8F5] py-20">
        <div className="max-w-md mx-auto px-4">
          <div className="bg-white rounded-2xl border border-stone-200/80 p-10 text-center shadow-2xs space-y-4">
            <div className="w-14 h-14 rounded-full bg-[#FAF8F5] border border-stone-200 flex items-center justify-center mx-auto text-stone-400">
              <ShoppingBag className="w-6 h-6 stroke-[1.5]" />
            </div>
            <h1 className="font-serif text-2xl font-light text-stone-900">
              سبد خرید شما برای تسویه حساب خالی است
            </h1>
            <p className="font-sans text-xs text-stone-500 leading-relaxed">
              ابتدا محصولات مراقبت از پوست یا آرایشی مورد نظر خود را به سبد خرید اضافه کنید.
            </p>
            <div className="pt-2 flex justify-center gap-3">
              <button
                type="button"
                onClick={onNavigateShop}
                className="bg-black hover:bg-stone-800 text-white font-sans text-xs font-semibold px-6 py-2.5 rounded transition-colors cursor-pointer"
              >
                مشاهده محصولات ←
              </button>
              <button
                type="button"
                onClick={onNavigateHome}
                className="bg-white hover:bg-stone-50 text-stone-700 border border-stone-300 font-sans text-xs font-medium px-5 py-2.5 rounded transition-colors cursor-pointer"
              >
                صفحه اصلی
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full bg-[#FAF8F5] pb-24">
      {/* 1. BREADCRUMBS */}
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
            <button
              type="button"
              onClick={onNavigateShop}
              className="hover:text-black transition-colors text-stone-600 cursor-pointer"
            >
              فروشگاه
            </button>
            <span className="text-stone-300">/</span>
            <span className="text-stone-900 font-semibold">تسویه حساب</span>
          </div>

          <div className="hidden sm:flex items-center gap-1.5 text-stone-500">
            <Lock className="w-3.5 h-3.5 text-stone-700" />
            <span>پرداخت ایمن و رمزنگاری‌شده</span>
          </div>
        </div>
      </div>

      {/* 2. PAGE TITLE & STEPS */}
      <section className="border-b border-stone-200/70 py-10 text-center px-4">
        <div className="max-w-3xl mx-auto space-y-2.5">
          <span className="font-sans text-xs font-medium text-[#9A8C7E] block">
            تکمیل سفارش آئورا
          </span>
          <h1 className="font-serif text-3xl sm:text-4xl font-light text-stone-900">
            تسویه حساب و اطلاعات ارسال
          </h1>
          <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-5 pt-2 text-[11px] font-sans text-stone-500">
            <span className="text-stone-900 font-semibold">۱. نشانی و اطلاعات تماس</span>
            <span className="text-stone-300">•</span>
            <span className="text-stone-900 font-semibold">۲. روش ارسال و نمونه هدیه</span>
            <span className="text-stone-300">•</span>
            <span className="text-stone-900 font-semibold">۳. بررسی و ثبت نهایی</span>
          </div>
        </div>
      </section>

      {/* 3. MAIN CHECKOUT GRID */}
      <form
        id="checkout-form"
        onSubmit={handleSubmitOrder}
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* RIGHT COLUMN IN RTL: FORM SECTIONS */}
          <div className="lg:col-span-7 space-y-6">
            {/* Section 1: Shipping Address */}
            <div className="bg-white rounded-2xl border border-stone-200/80 p-6 sm:p-7 shadow-2xs space-y-5">
              <div className="flex items-center justify-between border-b border-stone-100 pb-3">
                <h2 className="font-serif text-xl sm:text-2xl font-normal text-stone-900">
                  اطلاعات تحویل‌گیرنده
                </h2>
                <span className="font-sans text-[11px] text-stone-400">مرحله ۱ از ۳</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 font-sans">
                <div>
                  <label className="block text-xs font-medium text-stone-700 mb-1.5">
                    نام و نام خانوادگی *
                  </label>
                  <input
                    type="text"
                    value={formData.fullName}
                    onChange={(e) => handleFieldChange('fullName', e.target.value)}
                    placeholder="مثلاً سارا محمدی"
                    className={`w-full bg-[#FAF8F5] border rounded-lg px-3.5 py-2.5 text-xs text-stone-900 placeholder-stone-400 focus:outline-none focus:bg-white transition-colors ${
                      errors.fullName ? 'border-red-400' : 'border-stone-200 focus:border-stone-800'
                    }`}
                  />
                  {errors.fullName && (
                    <p className="text-[11px] text-red-600 mt-1">{errors.fullName}</p>
                  )}
                </div>

                <div>
                  <label className="block text-xs font-medium text-stone-700 mb-1.5">
                    شماره موبایل *
                  </label>
                  <input
                    type="tel"
                    dir="ltr"
                    value={formData.phone}
                    onChange={(e) => handleFieldChange('phone', e.target.value)}
                    placeholder="09123456789"
                    className={`w-full bg-[#FAF8F5] border rounded-lg px-3.5 py-2.5 text-xs text-stone-900 placeholder-stone-400 text-right focus:outline-none focus:bg-white transition-colors ${
                      errors.phone ? 'border-red-400' : 'border-stone-200 focus:border-stone-800'
                    }`}
                  />
                  {errors.phone && (
                    <p className="text-[11px] text-red-600 mt-1">{errors.phone}</p>
                  )}
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-xs font-medium text-stone-700 mb-1.5">
                    ایمیل (برای دریافت رسید و کد پیگیری)
                  </label>
                  <input
                    type="email"
                    dir="ltr"
                    value={formData.email}
                    onChange={(e) => handleFieldChange('email', e.target.value)}
                    placeholder="name@example.com"
                    className="w-full bg-[#FAF8F5] border border-stone-200 rounded-lg px-3.5 py-2.5 text-xs text-stone-900 placeholder-stone-400 text-right focus:outline-none focus:border-stone-800 focus:bg-white transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-stone-700 mb-1.5">
                    استان
                  </label>
                  <select
                    value={formData.province}
                    onChange={(e) => handleFieldChange('province', e.target.value)}
                    className="w-full bg-[#FAF8F5] border border-stone-200 rounded-lg px-3.5 py-2.5 text-xs text-stone-900 focus:outline-none focus:border-stone-800 cursor-pointer"
                  >
                    <option value="تهران">تهران</option>
                    <option value="اصفهان">اصفهان</option>
                    <option value="فارس">فارس</option>
                    <option value="خراسان رضوی">خراسان رضوی</option>
                    <option value="آذربایجان شرقی">آذربایجان شرقی</option>
                    <option value="گیلان">گیلان</option>
                    <option value="مازندران">مازندران</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-medium text-stone-700 mb-1.5">
                    شهر *
                  </label>
                  <input
                    type="text"
                    value={formData.city}
                    onChange={(e) => handleFieldChange('city', e.target.value)}
                    placeholder="تهران"
                    className={`w-full bg-[#FAF8F5] border rounded-lg px-3.5 py-2.5 text-xs text-stone-900 placeholder-stone-400 focus:outline-none focus:bg-white transition-colors ${
                      errors.city ? 'border-red-400' : 'border-stone-200 focus:border-stone-800'
                    }`}
                  />
                  {errors.city && (
                    <p className="text-[11px] text-red-600 mt-1">{errors.city}</p>
                  )}
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-xs font-medium text-stone-700 mb-1.5">
                    نشانی کامل پستی *
                  </label>
                  <input
                    type="text"
                    value={formData.address}
                    onChange={(e) => handleFieldChange('address', e.target.value)}
                    placeholder="خیابان، کوچه، پلاک، واحد"
                    className={`w-full bg-[#FAF8F5] border rounded-lg px-3.5 py-2.5 text-xs text-stone-900 placeholder-stone-400 focus:outline-none focus:bg-white transition-colors ${
                      errors.address ? 'border-red-400' : 'border-stone-200 focus:border-stone-800'
                    }`}
                  />
                  {errors.address && (
                    <p className="text-[11px] text-red-600 mt-1">{errors.address}</p>
                  )}
                </div>

                <div>
                  <label className="block text-xs font-medium text-stone-700 mb-1.5">
                    کد پستی *
                  </label>
                  <input
                    type="text"
                    dir="ltr"
                    value={formData.postalCode}
                    onChange={(e) => handleFieldChange('postalCode', e.target.value)}
                    placeholder="1234567890"
                    className={`w-full bg-[#FAF8F5] border rounded-lg px-3.5 py-2.5 text-xs text-stone-900 placeholder-stone-400 text-right focus:outline-none focus:bg-white transition-colors ${
                      errors.postalCode ? 'border-red-400' : 'border-stone-200 focus:border-stone-800'
                    }`}
                  />
                  {errors.postalCode && (
                    <p className="text-[11px] text-red-600 mt-1">{errors.postalCode}</p>
                  )}
                </div>

                <div>
                  <label className="block text-xs font-medium text-stone-700 mb-1.5">
                    توضیحات یا پیام کارت هدیه
                  </label>
                  <input
                    type="text"
                    value={formData.notes}
                    onChange={(e) => handleFieldChange('notes', e.target.value)}
                    placeholder="بسته‌بندی هدیه یا زمان مناسب تحویل"
                    className="w-full bg-[#FAF8F5] border border-stone-200 rounded-lg px-3.5 py-2.5 text-xs text-stone-900 placeholder-stone-400 focus:outline-none focus:border-stone-800 focus:bg-white transition-colors"
                  />
                </div>
              </div>
            </div>

            {/* Section 2: Shipping Method & Free Sample */}
            <div className="bg-white rounded-2xl border border-stone-200/80 p-6 sm:p-7 shadow-2xs space-y-5">
              <div className="flex items-center justify-between border-b border-stone-100 pb-3">
                <h2 className="font-serif text-xl sm:text-2xl font-normal text-stone-900">
                  روش ارسال و نمونه هدیه
                </h2>
                <span className="font-sans text-[11px] text-stone-400">مرحله ۲ از ۳</span>
              </div>

              {/* Shipping Options */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 font-sans">
                <button
                  type="button"
                  onClick={() => setShippingMethod('standard')}
                  className={`text-right rounded-xl p-4 border transition-all cursor-pointer ${
                    shippingMethod === 'standard'
                      ? 'bg-[#EAE4DC]/70 border-stone-900'
                      : 'bg-[#FAF8F5] border-stone-200 hover:border-stone-400'
                  }`}
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xs font-semibold text-stone-900 inline-flex items-center gap-1.5">
                      <Truck className="w-3.5 h-3.5" />
                      ارسال استاندارد
                    </span>
                    <span className="text-xs font-semibold text-stone-900">
                      {standardShippingFee === 0 ? 'رایگان' : formatPrice(standardShippingFee)}
                    </span>
                  </div>
                  <p className="text-[11px] text-stone-600">
                    تحویل ۲ تا ۴ روز کاری (رایگان بالای ۷۵ دلار)
                  </p>
                </button>

                <button
                  type="button"
                  onClick={() => setShippingMethod('express')}
                  className={`text-right rounded-xl p-4 border transition-all cursor-pointer ${
                    shippingMethod === 'express'
                      ? 'bg-[#EAE4DC]/70 border-stone-900'
                      : 'bg-[#FAF8F5] border-stone-200 hover:border-stone-400'
                  }`}
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xs font-semibold text-stone-900 inline-flex items-center gap-1.5">
                      <Truck className="w-3.5 h-3.5" />
                      ارسال اکسپرس ویژه
                    </span>
                    <span className="text-xs font-semibold text-stone-900">
                      {formatPrice(8)}
                    </span>
                  </div>
                  <p className="text-[11px] text-stone-600">
                    تحویل سریع ۱ تا ۲ روز کاری با بسته‌بندی ویژه
                  </p>
                </button>
              </div>

              {/* Free Sample Selector */}
              <div className="pt-2 border-t border-stone-100 space-y-2.5">
                <div className="flex items-center gap-1.5 text-xs font-sans font-semibold text-stone-900">
                  <Gift className="w-4 h-4 text-[#9A8C7E]" />
                  <span>انتخاب نمونه هدیه رایگان همراه سفارش</span>
                </div>
                <div className="grid grid-cols-1 gap-2">
                  {FREE_SAMPLES.map((sample) => {
                    const isSelected = selectedSample === sample.id;
                    return (
                      <button
                        key={sample.id}
                        type="button"
                        onClick={() => setSelectedSample(sample.id)}
                        className={`flex items-center justify-between px-3.5 py-2.5 rounded-lg border text-xs font-sans transition-colors cursor-pointer ${
                          isSelected
                            ? 'bg-[#FAF8F5] border-stone-900 text-stone-900 font-medium'
                            : 'bg-white border-stone-200 text-stone-600 hover:border-stone-400'
                        }`}
                      >
                        <span>{sample.name}</span>
                        <span className="text-[11px] text-emerald-700 font-semibold">رایگان</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Section 3: Payment Method */}
            <div className="bg-white rounded-2xl border border-stone-200/80 p-6 sm:p-7 shadow-2xs space-y-5">
              <div className="flex items-center justify-between border-b border-stone-100 pb-3">
                <h2 className="font-serif text-xl sm:text-2xl font-normal text-stone-900">
                  روش پرداخت
                </h2>
                <span className="font-sans text-[11px] text-stone-400">مرحله ۳ از ۳</span>
              </div>

              <div className="space-y-2.5 font-sans">
                {PAYMENT_METHODS.map((method) => {
                  const IconComponent = method.icon;
                  const isActive = paymentMethod === method.id;
                  return (
                    <button
                      key={method.id}
                      type="button"
                      onClick={() => setPaymentMethod(method.id)}
                      className={`w-full text-right rounded-xl p-4 border transition-all flex items-center justify-between gap-4 cursor-pointer ${
                        isActive
                          ? 'bg-[#EAE4DC]/70 border-stone-900'
                          : 'bg-[#FAF8F5] border-stone-200 hover:border-stone-400'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-full bg-white border border-stone-200 flex items-center justify-center text-stone-800 flex-shrink-0">
                          <IconComponent className="w-4 h-4 stroke-[1.5]" />
                        </div>
                        <div>
                          <span className="block text-xs font-semibold text-stone-900">
                            {method.title}
                          </span>
                          <span className="block text-[11px] text-stone-500 mt-0.5">
                            {method.subtitle}
                          </span>
                        </div>
                      </div>
                      <span
                        className={`w-4 h-4 rounded-full border flex items-center justify-center flex-shrink-0 ${
                          isActive ? 'border-black bg-black' : 'border-stone-300 bg-white'
                        }`}
                      >
                        {isActive && <span className="w-1.5 h-1.5 rounded-full bg-white" />}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* LEFT COLUMN IN RTL: STICKY ORDER SUMMARY */}
          <div className="lg:col-span-5 lg:sticky lg:top-32 space-y-5">
            <div className="bg-white rounded-2xl border border-stone-200/80 p-6 sm:p-7 shadow-2xs space-y-5">
              <div className="flex items-center justify-between border-b border-stone-100 pb-3">
                <h2 className="font-serif text-xl sm:text-2xl font-normal text-stone-900">
                  خلاصه سفارش
                </h2>
                <span className="font-sans text-xs text-stone-500">
                  {toPersianDigits(cartItems.reduce((sum, i) => sum + i.quantity, 0))} کالا
                </span>
              </div>

              {/* Cart Items */}
              <div className="divide-y divide-stone-100 max-h-72 overflow-y-auto pr-1">
                {cartItems.map((item) => (
                  <div key={item.id} className="py-3.5 flex items-center gap-3.5">
                    <div className="w-14 h-14 rounded-lg bg-[#F5F2EC] overflow-hidden flex-shrink-0 border border-stone-200/60">
                      {item.image && (
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-full h-full object-cover object-center"
                        />
                      )}
                    </div>

                    <div className="flex-1 min-w-0 font-sans">
                      <h3 className="text-xs font-medium text-stone-900 truncate">
                        {item.name}
                      </h3>
                      <div className="flex items-center gap-2 mt-1.5">
                        <div className="flex items-center border border-stone-200 rounded text-[11px]">
                          <button
                            type="button"
                            onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
                            className="px-2 py-0.5 text-stone-600 hover:text-black cursor-pointer"
                          >
                            -
                          </button>
                          <span className="px-2 font-semibold text-stone-800">
                            {toPersianDigits(item.quantity)}
                          </span>
                          <button
                            type="button"
                            onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                            className="px-2 py-0.5 text-stone-600 hover:text-black cursor-pointer"
                          >
                            +
                          </button>
                        </div>
                        <button
                          type="button"
                          aria-label="حذف کالا"
                          onClick={() => onRemoveItem(item.id)}
                          className="text-stone-400 hover:text-red-500 p-0.5 transition-colors cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>

                    <div className="font-sans text-xs font-semibold text-stone-900 whitespace-nowrap">
                      {formatPrice(item.price * item.quantity)}
                    </div>
                  </div>
                ))}
              </div>

              {/* Promo Code Box */}
              <div className="pt-3 border-t border-stone-100 space-y-2">
                <div className="flex items-center justify-between text-xs font-sans">
                  <span className="text-stone-700 font-medium inline-flex items-center gap-1.5">
                    <Tag className="w-3.5 h-3.5 text-[#9A8C7E]" />
                    کد تخفیف
                  </span>
                  {!appliedPromo && (
                    <span className="text-[11px] text-stone-400">کد پیشنهادی: AURA15</span>
                  )}
                </div>

                {appliedPromo ? (
                  <div className="flex items-center justify-between bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-lg px-3 py-2 text-xs font-sans">
                    <span>
                      کد <strong>{appliedPromo.code}</strong> اعمال شد ({appliedPromo.label})
                    </span>
                    <button
                      type="button"
                      onClick={handleRemovePromo}
                      className="text-emerald-700 hover:text-emerald-950 underline text-[11px] cursor-pointer"
                    >
                      حذف
                    </button>
                  </div>
                ) : (
                  <div className="flex items-center gap-2">
                    <input
                      type="text"
                      dir="ltr"
                      value={promoInput}
                      onChange={(e) => setPromoInput(e.target.value)}
                      placeholder="AURA15"
                      className="flex-1 bg-[#FAF8F5] border border-stone-200 rounded-lg px-3 py-2 text-xs font-sans text-stone-900 placeholder-stone-400 text-right focus:outline-none focus:border-stone-800"
                    />
                    <button
                      type="button"
                      onClick={handleApplyPromo}
                      className="bg-stone-900 hover:bg-black text-white font-sans text-xs font-medium px-4 py-2 rounded-lg transition-colors cursor-pointer"
                    >
                      اعمال کد
                    </button>
                  </div>
                )}

                {promoMessage && !appliedPromo && (
                  <p
                    className={`text-[11px] font-sans ${
                      promoMessage.type === 'error' ? 'text-red-600' : 'text-emerald-700'
                    }`}
                  >
                    {promoMessage.text}
                  </p>
                )}
              </div>

              {/* Totals */}
              <div className="pt-3 border-t border-stone-200/80 space-y-2 text-xs font-sans">
                <div className="flex justify-between text-stone-600">
                  <span>جمع جزء</span>
                  <span className="font-medium text-stone-900">{formatPrice(subtotal)}</span>
                </div>

                {discountAmount > 0 && (
                  <div className="flex justify-between text-emerald-700">
                    <span>تخفیف ({appliedPromo.code})</span>
                    <span className="font-medium">− {formatPrice(discountAmount)}</span>
                  </div>
                )}

                <div className="flex justify-between text-stone-600">
                  <span>هزینه ارسال</span>
                  <span className="font-medium text-stone-900">
                    {shippingCost === 0 ? 'رایگان' : formatPrice(shippingCost)}
                  </span>
                </div>

                <div className="flex justify-between text-stone-600">
                  <span>نمونه هدیه انتخابی</span>
                  <span className="font-medium text-emerald-700">رایگان</span>
                </div>

                <div className="flex justify-between text-sm font-semibold text-stone-900 pt-3 border-t border-stone-200">
                  <span>مبلغ قابل پرداخت</span>
                  <span>{formatPrice(finalTotal)}</span>
                </div>
              </div>

              {/* Submit Order Button */}
              <button
                type="submit"
                className="w-full bg-black hover:bg-stone-800 text-white font-sans text-xs font-semibold py-3.5 px-6 rounded transition-colors flex items-center justify-center gap-2 shadow-sm cursor-pointer"
              >
                <Lock className="w-3.5 h-3.5" />
                <span>ثبت نهایی سفارش و پرداخت • {formatPrice(finalTotal)}</span>
              </button>

              {/* Trust Strip */}
              <div className="pt-2 grid grid-cols-2 gap-2 text-[11px] font-sans text-stone-500">
                <div className="flex items-center gap-1.5">
                  <ShieldCheck className="w-3.5 h-3.5 text-stone-700 flex-shrink-0" />
                  <span>ضمانت اصالت محصولات</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <RotateCcw className="w-3.5 h-3.5 text-stone-700 flex-shrink-0" />
                  <span>۳۰ روز ضمانت بازگشت</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
}
