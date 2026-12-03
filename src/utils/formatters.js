const PERSIAN_DIGITS = ['۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹'];

/**
 * Convert Western digits in a string or number to Persian digits.
 */
export function toPersianDigits(value) {
  return String(value).replace(/\d/g, (digit) => PERSIAN_DIGITS[Number(digit)]);
}

/**
 * Format numeric USD price cleanly for Persian UI.
 */
export function formatPrice(amount) {
  const numeric = Number(amount);
  const formatted = Number.isInteger(numeric) ? numeric.toString() : numeric.toFixed(2);
  return `${toPersianDigits(formatted)} دلار`;
}
