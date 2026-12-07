import { products as localCatalog } from "../data/catalog";
import { apiRequest, isBackendConfigured } from "./apiClient";

export async function fetchProducts(params = {}) {
  if (isBackendConfigured()) {
    const query = new URLSearchParams(params).toString();
    return apiRequest(`/api/products${query ? `?${query}` : ""}`);
  }
  return localCatalog;
}

export async function fetchProductById(id) {
  if (isBackendConfigured()) {
    return apiRequest(`/api/products/${encodeURIComponent(id)}`);
  }
  return localCatalog.find((item) => item.id === Number(id)) ?? null;
}
