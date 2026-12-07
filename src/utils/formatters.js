import { APP_CONFIG } from "../constants/config";

export function formatPrice(price) {
  const numeric = Number(price);
  if (!Number.isFinite(numeric)) return `${APP_CONFIG.currencySymbol}0`;
  return `${APP_CONFIG.currencySymbol}${numeric.toLocaleString(APP_CONFIG.locale)}`;
}

export function calculateDiscountPercent(price, originalPrice) {
  if (!Number.isFinite(price) || !Number.isFinite(originalPrice) || originalPrice <= price || originalPrice <= 0) {
    return 0;
  }
  return Math.round(((originalPrice - price) / originalPrice) * 100);
}

export function cartSubtotal(items = []) {
  return items.reduce((sum, item) => sum + item.price * item.quantity, 0);
}

export function cartDiscount(items = []) {
  return items.reduce(
    (sum, item) =>
      item.originalPrice > item.price
        ? sum + (item.originalPrice - item.price) * item.quantity
        : sum,
    0
  );
}

export function catalogLink(filters = {}) {
  const clean = Object.fromEntries(
    Object.entries(filters).filter(([, value]) => value !== "" && value != null)
  );
  const query = new URLSearchParams(clean).toString();
  return query ? `/products?${query}` : "/products";
}

export function getInitials(name = "") {
  const parts = name.trim().split(/\s+/).filter(Boolean).slice(0, 2);
  if (parts.length === 0) return "SZ";
  return parts.map((part) => Array.from(part)[0]).join("").toLocaleUpperCase();
}
