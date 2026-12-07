import { APP_CONFIG } from "../constants/config";

export class ApiError extends Error {
  constructor(message, status = 500, code = "API_ERROR") {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.code = code;
  }
}

export async function apiRequest(endpoint, options = {}) {
  const baseUrl = APP_CONFIG.apiBaseUrl;
  if (!baseUrl) {
    throw new ApiError("Backend API URL is not configured (VITE_API_BASE_URL).", 503, "BACKEND_UNCONFIGURED");
  }

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), options.timeout ?? 10000);

  try {
    const response = await fetch(`${baseUrl.replace(/\/$/, "")}${endpoint}`, {
      headers: {
        "Content-Type": "application/json",
        ...options.headers,
      },
      credentials: "include",
      ...options,
      signal: options.signal ?? controller.signal,
    });

    const isJson = response.headers.get("content-type")?.includes("application/json");
    const payload = isJson ? await response.json() : null;

    if (!response.ok) {
      throw new ApiError(
        payload?.message || `Request failed with status ${response.status}`,
        response.status,
        payload?.code || "HTTP_ERROR"
      );
    }

    return payload;
  } catch (error) {
    if (error instanceof ApiError) throw error;
    if (error.name === "AbortError") {
      throw new ApiError("Request timed out. Please try again.", 408, "TIMEOUT");
    }
    throw new ApiError("Network error while contacting server.", 0, "NETWORK_ERROR");
  } finally {
    clearTimeout(timeoutId);
  }
}

export function isBackendConfigured() {
  return Boolean(APP_CONFIG.apiBaseUrl);
}
