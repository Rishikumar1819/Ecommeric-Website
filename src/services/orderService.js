import { APP_CONFIG } from "../constants/config";
import { products } from "../data/catalog";
import { readJsonStorage, writeJsonStorage } from "../utils/storage";
import { apiRequest, isBackendConfigured } from "./apiClient";

function restoreOrderItem(item) {
  if (!item || !Number.isInteger(item.id) || typeof item.name !== "string" || !Number.isFinite(item.price)) {
    return null;
  }
  if (!Number.isInteger(item.quantity) || item.quantity < 1) return null;
  const catalogMatch = products.find((product) => product.id === item.id);
  if (catalogMatch?.image && !catalogMatch.image.startsWith("https://")) {
    return { ...item, image: catalogMatch.image };
  }
  return item;
}

function restoreOrder(order) {
  if (typeof order?.id !== "string" || !Array.isArray(order.items) || !Number.isFinite(order.total)) {
    return null;
  }
  return { ...order, items: order.items.map(restoreOrderItem).filter(Boolean) };
}

export function loadLocalOrders() {
  return readJsonStorage(APP_CONFIG.storageKeys.orders, [], (data) =>
    Array.isArray(data) ? data.map(restoreOrder).filter(Boolean) : []
  );
}

export function saveLocalOrders(orders) {
  writeJsonStorage(APP_CONFIG.storageKeys.orders, orders);
}

export async function createOrderApi(orderPayload) {
  if (!isBackendConfigured()) return null;
  return apiRequest("/api/orders", {
    method: "POST",
    body: JSON.stringify(orderPayload),
  });
}
