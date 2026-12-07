import { APP_CONFIG } from "../constants/config";
import { readJsonStorage, writeJsonStorage } from "../utils/storage";
import { apiRequest, isBackendConfigured } from "./apiClient";

export function loadSavedAddresses() {
  return readJsonStorage(APP_CONFIG.storageKeys.addresses, [], (data) =>
    Array.isArray(data) ? data.filter((addr) => addr && typeof addr.id === "string") : []
  );
}

export function saveAddressesLocal(addresses) {
  writeJsonStorage(APP_CONFIG.storageKeys.addresses, addresses);
}

export async function updateProfileApi(profileUpdates) {
  if (!isBackendConfigured()) return profileUpdates;
  return apiRequest("/api/user/profile", {
    method: "PATCH",
    body: JSON.stringify(profileUpdates),
  });
}
