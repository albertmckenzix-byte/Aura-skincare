import React from 'react';
import { X, Trash2, ArrowLeft, ShoppingBag } from 'lucide-react';
import { formatPrice, toPersianDigits } from '../utils/formatters';

export default function CartDrawer({
  isOpen,
  onClose,
  cartItems = [],
  onUpdateQuantity,
  onRemoveItem,
  onCheckout,
  onShop,
}) {
  if (!isOpen) return null;

  const subtotal = cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const freeShippingThreshold = 75.0;
  const amountAway = freeShippingThreshold - subtotal;
  const progressPercent = Math.min(100, Math.round((subtotal / freeShippingThreshold) * 100));
  const totalCount = cartItems.reduce((a, b) => a + b.quantity, 0);

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop */}
      <div
        onClick={onClose}
        className="fixed inset-0 bg-black/50 backdrop-blur-xs transition-opacity duration-300"
      />

      <div className="fixed inset-y-0 left-0 max-w-full flex pr-10">
        <div className="w-screen max-w-md bg-white shadow-2xl flex flex-col justify-between">
          {/* Header */}
          <div className="px-6 py-5 border-b border-stone-200 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <ShoppingBag className="w-5 h-5 text-stone-800" />
              <h3 className="font-serif text-xl font-medium text-stone-900">
                سبد خرید شما ({toPersianDigits(totalCount)})
              </h3>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="بستن سبد خرید"
              className="p-1.5 text-stone-400 hover:text-stone-900 transition-colors rounded-full hover:bg-stone-100"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Free Shipping Progress Indicator */}
          <div className="bg-[#FAF8F5] px-6 py-3 border-b border-stone-200 text-xs font-sans">
            {amountAway > 0 ? (
              <p className="text-stone-700">
                با افزودن <span className="font-semibold text-black">{formatPrice(amountAway)}</span> دیگر، <span className="font-semibold text-stone-900">ارسال رایگان</span> برای شما فعال می‌شود!
              </p>
            ) : (
              <p className="text-emerald-700 font-medium flex items-center gap-1.5">
                <span>🎉</span> ارسال رایگان ویژه برای سفارش شما فعال شد!
              </p>
            )}
            <div className="w-full bg-stone-200 h-1.5 rounded-full mt-2 overflow-hidden">
              <div
                className="bg-stone-900 h-full rounded-full transition-all duration-300"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
          </div>

          {/* Cart Item List */}
          <div className="flex-1 overflow-y-auto px-6 py-4 divide-y divide-stone-100">
            {cartItems.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center py-12">
                <div className="w-16 h-16 rounded-full bg-stone-100 flex items-center justify-center text-stone-400 mb-4">
                  <ShoppingBag className="w-8 h-8 stroke-[1.25]" />
                </div>
                <h4 className="font-serif text-xl text-stone-800 mb-1">سبد خرید شما خالی است</h4>
                <p className="font-sans text-xs text-stone-500 max-w-xs mb-6 leading-relaxed">
                  فرمولاسیون‌های خالص گیاهی ما را کاوش کنید و روتین اختصاصی مراقبت از پوست خود را بسازید.
                </p>
                <button
                  type="button"
                  onClick={onShop || onClose}
                  className="bg-black hover:bg-stone-800 text-white font-sans text-xs px-6 py-2.5 transition-colors font-medium shadow-sm cursor-pointer"
                >
                  مشاهده محصولات
                </button>
              </div>
            ) : (
              cartItems.map((item) => (
                <div key={item.id} className="py-4 flex gap-4 items-center">
                  {/* Thumbnail */}
                  <div className="w-16 h-16 bg-[#F5F2EC] rounded-lg overflow-hidden flex items-center justify-center text-[10px] text-stone-400 flex-shrink-0 font-sans">
                    {item.image ? (
                      <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                    ) : (
                      <span>[ تصویر محصول ]</span>
                    )}
                  </div>

                  {/* Info */}
                  <div className="flex-1 min-w-0">
                    <h4 className="font-sans font-medium text-xs text-stone-900 truncate">
                      {item.name}
                    </h4>
                    <p className="font-sans text-[11px] text-stone-500 mt-0.5">
                      {formatPrice(item.price)}
                    </p>

                    {/* Quantity Selector */}
                    <div className="flex items-center gap-2 mt-2">
                      <div className="flex items-center border border-stone-200 rounded text-xs">
                        <button
                          type="button"
                          onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
                          className="px-2 py-0.5 text-stone-600 hover:text-black"
                        >
                          -
                        </button>
                        <span className="px-2 font-semibold text-stone-800">
                          {toPersianDigits(item.quantity)}
                        </span>
                        <button
                          type="button"
                          onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                          className="px-2 py-0.5 text-stone-600 hover:text-black"
                        >
                          +
                        </button>
                      </div>

                      <button
                        type="button"
                        onClick={() => onRemoveItem(item.id)}
                        className="text-stone-400 hover:text-red-500 p-1 transition-colors"
                        aria-label="حذف محصول"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>

                  {/* Line Total */}
                  <div className="text-left font-sans text-xs font-semibold text-stone-900 whitespace-nowrap">
                    {formatPrice(item.price * item.quantity)}
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Footer Checkout Summary */}
          {cartItems.length > 0 && (
            <div className="border-t border-stone-200 px-6 py-5 bg-[#FAF8F5] space-y-4">
              <div className="space-y-1.5 text-xs font-sans">
                <div className="flex justify-between text-stone-600">
                  <span>جمع جزء</span>
                  <span className="font-medium text-stone-900">{formatPrice(subtotal)}</span>
                </div>
                <div className="flex justify-between text-stone-600">
                  <span>هزینه ارسال تخمینی</span>
                  <span className="text-stone-900 font-medium">
                    {subtotal >= freeShippingThreshold ? 'رایگان' : formatPrice(5)}
                  </span>
                </div>
                <div className="flex justify-between text-sm font-semibold text-stone-900 pt-2 border-t border-stone-200/80">
                  <span>مبلغ قابل پرداخت</span>
                  <span>
                    {formatPrice(subtotal + (subtotal >= freeShippingThreshold ? 0 : 5))}
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={onCheckout}
                className="w-full bg-black hover:bg-stone-800 text-white font-sans text-xs font-semibold py-3.5 rounded transition-colors flex items-center justify-center gap-2 shadow-sm cursor-pointer"
              >
                <span>ادامه و تسویه حساب</span>
                <ArrowLeft className="w-4 h-4" />
              </button>

              <p className="text-[11px] text-center text-stone-400 font-sans">
                مالیات و کدهای تخفیف در مرحله تسویه حساب محاسبه می‌شوند. نمونه هدیه در سفارش لحاظ می‌شود.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
