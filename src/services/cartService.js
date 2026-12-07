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

function restoreCartItem(item) {
  if (!Number.isInteger(item?.quantity) || item.quantity < 1) return null;
  return restoreProduct(item);
}

export function loadLocalCart() {
  return readJsonStorage(APP_CONFIG.storageKeys.cart, [], (data) =>
    Array.isArray(data) ? data.map(restoreCartItem).filter(Boolean) : []
  );
}

export function saveLocalCart(cart) {
  writeJsonStorage(APP_CONFIG.storageKeys.cart, cart);
}

export async function syncCartWithApi(cart) {
  if (!isBackendConfigured()) return cart;
  return apiRequest("/api/cart", {
    method: "PUT",
    body: JSON.stringify({ items: cart }),
  });
}
