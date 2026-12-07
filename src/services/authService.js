import { APP_CONFIG } from "../constants/config";
import { readJsonStorage, removeStorageKey, writeJsonStorage } from "../utils/storage";
import { apiRequest, isBackendConfigured } from "./apiClient";

function sanitizeUser(user) {
  if (!user || typeof user.email !== "string") return null;
  return {
    id: user.id ?? `local_${Date.now()}`,
    name: String(user.name || user.email.split("@")[0]).trim(),
    email: user.email.trim(),
    phone: typeof user.phone === "string" ? user.phone : "",
    role: user.role === "admin" ? "admin" : "customer",
    mode: isBackendConfigured() ? "api" : "frontend-session",
  };
}

export function getSavedSession() {
  return readJsonStorage(APP_CONFIG.storageKeys.user, null, (data) =>
    data && typeof data.email === "string" ? sanitizeUser(data) : null
  );
}

export async function loginUser({ email, password, remember = true }) {
  if (isBackendConfigured()) {
    const data = await apiRequest("/api/auth/login", {
      method: "POST",
      body: JSON.stringify({ email, password, remember }),
    });
    const session = sanitizeUser(data.user ?? data);
    if (remember) writeJsonStorage(APP_CONFIG.storageKeys.user, session);
    return session;
  }

  // Frontend session mode: never store passwords in LocalStorage.
  const session = sanitizeUser({
    name: email.split("@")[0],
    email,
  });
  if (remember) {
    writeJsonStorage(APP_CONFIG.storageKeys.user, session);
  } else {
    removeStorageKey(APP_CONFIG.storageKeys.user);
  }
  return session;
}

export async function signupUser({ name, email, password }) {
  if (isBackendConfigured()) {
    const data = await apiRequest("/api/auth/signup", {
      method: "POST",
      body: JSON.stringify({ name, email, password }),
    });
    const session = sanitizeUser(data.user ?? data);
    writeJsonStorage(APP_CONFIG.storageKeys.user, session);
    return session;
  }

  const session = sanitizeUser({ name, email });
  writeJsonStorage(APP_CONFIG.storageKeys.user, session);
  return session;
}

export async function logoutUser() {
  if (isBackendConfigured()) {
    await apiRequest("/api/auth/logout", { method: "POST" }).catch(() => {});
  }
  removeStorageKey(APP_CONFIG.storageKeys.user);
}
