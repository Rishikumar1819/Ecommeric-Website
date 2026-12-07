import { APP_CONFIG } from "../constants/config";
import { products } from "../data/catalog";
import { readJsonStorage, writeJsonStorage } from "../utils/storage";
import { apiRequest, isBackendConfigured } from "./apiClient";

function restoreProduct(item) {
  if (!item || !Number.isInteger(item.id) || typeof item.name !== "string" || !Number.isFinite(item.price)) {
    return null;
  }
  const catalogMatch = products.find((product) => product.id === item.id);
  if (catalogMatch?.image && !catalogMatch.image.startsWith("https://")) {
    return { ...item, image: catalogMatch.image };
  }
  return item;
}

export function loadLocalWishlist() {
  return readJsonStorage(APP_CONFIG.storageKeys.wishlist, [], (data) =>
    Array.isArray(data) ? data.map(restoreProduct).filter(Boolean) : []
  );
}

export function saveLocalWishlist(wishlist) {
  writeJsonStorage(APP_CONFIG.storageKeys.wishlist, wishlist);
}

export async function toggleWishlistApi(productId) {
  if (!isBackendConfigured()) return null;
  return apiRequest(`/api/wishlist/${encodeURIComponent(productId)}`, { method: "POST" });
}
