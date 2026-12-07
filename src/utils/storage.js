export function readJsonStorage(key, fallback = null, validator = null) {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw);
    if (typeof validator === "function") {
      return validator(parsed);
    }
    return parsed ?? fallback;
  } catch (error) {
    console.error(`Storage read failed for ${key}:`, error);
    return fallback;
  }
}

export function writeJsonStorage(key, value) {
  try {
    if (value === null || value === undefined) {
      localStorage.removeItem(key);
      return true;
    }
    localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch (error) {
    console.error(`Storage write failed for ${key}:`, error);
    return false;
  }
}

export function removeStorageKey(key) {
  try {
    localStorage.removeItem(key);
  } catch (error) {
    console.error(`Storage remove failed for ${key}:`, error);
  }
}
