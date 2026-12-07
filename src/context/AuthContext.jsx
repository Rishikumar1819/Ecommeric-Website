import { createContext, useCallback, useContext, useState } from "react";
import { APP_CONFIG } from "../constants/config";
import { getSavedSession, loginUser, logoutUser, signupUser } from "../services/authService";
import { loadSavedAddresses, saveAddressesLocal, updateProfileApi } from "../services/userService";
import { writeJsonStorage } from "../utils/storage";
import { useToast } from "./ToastContext";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const { showToast } = useToast();
  const [user, setUser] = useState(() => getSavedSession());
  const [addresses, setAddresses] = useState(() => loadSavedAddresses());

  const login = useCallback(async (credentials) => {
    const session = await loginUser(credentials);
    setUser(session);
    showToast(`Welcome back, ${session.name}`, "success");
    return session;
  }, [showToast]);

  const signup = useCallback(async (payload) => {
    const session = await signupUser(payload);
    setUser(session);
    showToast(`Account created for ${session.name}`, "success");
    return session;
  }, [showToast]);

  const logout = useCallback(async () => {
    await logoutUser();
    setUser(null);
    showToast("Signed out of your account", "info");
  }, [showToast]);

  const updateProfile = useCallback(async (updates) => {
    if (!user) return null;
    const merged = { ...user, ...updates };
    await updateProfileApi(updates);
    setUser(merged);
    writeJsonStorage(APP_CONFIG.storageKeys.user, merged);
    showToast("Profile details updated", "success");
    return merged;
  }, [user, showToast]);

  const saveAddress = useCallback((address) => {
    setAddresses((prev) => {
      const id = address.id || `addr_${Date.now()}`;
      const exists = prev.some((a) => a.id === id);
      const next = exists
        ? prev.map((a) => (a.id === id ? { ...address, id } : a))
        : [{ ...address, id, isDefault: prev.length === 0 }, ...prev];
      saveAddressesLocal(next);
      return next;
    });
    showToast("Delivery address saved", "success");
  }, [showToast]);

  const removeAddress = useCallback((id) => {
    setAddresses((prev) => {
      const next = prev.filter((a) => a.id !== id);
      saveAddressesLocal(next);
      return next;
    });
    showToast("Address removed", "info");
  }, [showToast]);

  const setDefaultAddress = useCallback((id) => {
    setAddresses((prev) => {
      const next = prev.map((a) => ({ ...a, isDefault: a.id === id }));
      saveAddressesLocal(next);
      return next;
    });
    showToast("Default delivery address updated", "success");
  }, [showToast]);

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: Boolean(user),
        addresses,
        login,
        signup,
        logout,
        updateProfile,
        saveAddress,
        removeAddress,
        setDefaultAddress,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
