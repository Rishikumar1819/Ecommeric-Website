import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { APP_CONFIG } from "../constants/config";
import { loadLocalCart, saveLocalCart } from "../services/cartService";
import { createOrderApi, loadLocalOrders, saveLocalOrders } from "../services/orderService";
import { fetchProducts } from "../services/productService";
import { loadLocalWishlist, saveLocalWishlist } from "../services/wishlistService";
import { cartDiscount, cartSubtotal } from "../utils/formatters";
import { readJsonStorage, writeJsonStorage } from "../utils/storage";
import { useToast } from "./ToastContext";

const StoreContext = createContext(null);

export function StoreProvider({ children }) {
  const { showToast } = useToast();

  const [products, setProducts] = useState([]);
  const [productsLoading, setProductsLoading] = useState(true);
  const [productsError, setProductsError] = useState("");

  const [cart, setCart] = useState(() => loadLocalCart());
  const [wishlist, setWishlist] = useState(() => loadLocalWishlist());
  const [orders, setOrders] = useState(() => loadLocalOrders());
  const [recentlyViewedIds, setRecentlyViewedIds] = useState(() =>
    readJsonStorage(APP_CONFIG.storageKeys.recentlyViewed, [], (data) =>
      Array.isArray(data) ? data.filter((id) => Number.isInteger(id)) : []
    )
  );

  const loadCatalog = useCallback(async () => {
    setProductsLoading(true);
    setProductsError("");
    try {
      const list = await fetchProducts();
      setProducts(Array.isArray(list) ? list : []);
    } catch (error) {
      setProductsError(error?.message || "Unable to load products.");
    } finally {
      setProductsLoading(false);
    }
  }, []);

  useEffect(() => {
    let active = true;
    fetchProducts()
      .then((list) => {
        if (active) setProducts(Array.isArray(list) ? list : []);
      })
      .catch((error) => {
        if (active) setProductsError(error?.message || "Unable to load products.");
      })
      .finally(() => {
        if (active) setProductsLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    saveLocalCart(cart);
  }, [cart]);

  useEffect(() => {
    saveLocalWishlist(wishlist);
  }, [wishlist]);

  useEffect(() => {
    saveLocalOrders(orders);
  }, [orders]);

  useEffect(() => {
    writeJsonStorage(APP_CONFIG.storageKeys.recentlyViewed, recentlyViewedIds);
  }, [recentlyViewedIds]);

  const cartCount = useMemo(
    () => cart.reduce((total, item) => total + item.quantity, 0),
    [cart]
  );

  const wishlistCount = wishlist.length;
  const subtotal = useMemo(() => cartSubtotal(cart), [cart]);
  const discountTotal = useMemo(() => cartDiscount(cart), [cart]);

  const recentlyViewed = useMemo(
    () =>
      recentlyViewedIds
        .map((id) => products.find((p) => p.id === id))
        .filter(Boolean),
    [recentlyViewedIds, products]
  );

  const recordRecentlyViewed = useCallback((productId) => {
    if (!Number.isInteger(productId)) return;
    setRecentlyViewedIds((prev) => {
      const next = [productId, ...prev.filter((id) => id !== productId)].slice(
        0,
        APP_CONFIG.recentlyViewedLimit
      );
      return next;
    });
  }, []);

  const addToCart = useCallback(
    (product, quantity = 1) => {
      const safeQty = Math.max(1, Math.min(APP_CONFIG.maxCartQuantity, Math.floor(Number(quantity) || 1)));
      setCart((prev) => {
        const existing = prev.find((item) => item.id === product.id);
        if (existing) {
          const nextQty = Math.min(APP_CONFIG.maxCartQuantity, existing.quantity + safeQty);
          return prev.map((item) =>
            item.id === product.id ? { ...item, quantity: nextQty } : item
          );
        }
        return [...prev, { ...product, quantity: safeQty }];
      });
      showToast(`Added "${product.name}" to cart`, "success");
    },
    [showToast]
  );

  const updateQuantity = useCallback((id, delta) => {
    setCart((prev) =>
      prev
        .map((item) => {
          if (item.id !== id) return item;
          const nextQty = Math.min(APP_CONFIG.maxCartQuantity, item.quantity + delta);
          return { ...item, quantity: nextQty };
        })
        .filter((item) => item.quantity > 0)
    );
  }, []);

  const removeFromCart = useCallback(
    (id) => {
      setCart((prev) => prev.filter((item) => item.id !== id));
      showToast("Item removed from cart", "info");
    },
    [showToast]
  );

  const clearCart = useCallback(() => {
    setCart([]);
  }, []);

  const toggleWishlist = useCallback(
    (product) => {
      let added = false;
      setWishlist((prev) => {
        const exists = prev.some((item) => item.id === product.id);
        if (exists) {
          added = false;
          return prev.filter((item) => item.id !== product.id);
        }
        added = true;
        return [product, ...prev];
      });
      showToast(
        added ? `Saved "${product.name}" to wishlist` : `Removed "${product.name}" from wishlist`,
        added ? "success" : "info"
      );
    },
    [showToast]
  );

  const moveToWishlist = useCallback(
    (item) => {
      setCart((prev) => prev.filter((p) => p.id !== item.id));
      setWishlist((prev) => (prev.some((p) => p.id === item.id) ? prev : [item, ...prev]));
      showToast(`Moved "${item.name}" to wishlist`, "info");
    },
    [showToast]
  );

  const moveToCart = useCallback(
    (item) => {
      setWishlist((prev) => prev.filter((p) => p.id !== item.id));
      setCart((prev) => {
        const existing = prev.find((p) => p.id === item.id);
        if (existing) {
          return prev.map((p) =>
            p.id === item.id
              ? { ...p, quantity: Math.min(APP_CONFIG.maxCartQuantity, p.quantity + 1) }
              : p
          );
        }
        return [...prev, { ...item, quantity: 1 }];
      });
      showToast(`Moved "${item.name}" to cart`, "success");
    },
    [showToast]
  );

  const placeOrder = useCallback(
    async (customer) => {
      if (customer?.payment !== "Cash on Delivery") {
        showToast("Only Cash on Delivery is currently supported.", "error");
        return null;
      }
      if (cart.length === 0) {
        showToast("Your cart is empty.", "warning");
        return null;
      }

      const newOrder = {
        id: `SZ${Date.now()}`,
        date: new Date().toLocaleString(APP_CONFIG.locale),
        items: cart.map((item) => ({ ...item })),
        total: cartSubtotal(cart),
        payment: customer.payment,
        status: "Order Confirmed",
        customer: {
          name: customer.name,
          email: customer.email,
          phone: customer.phone,
        },
        shippingAddress: {
          address: customer.address,
          city: customer.city,
          state: customer.state,
          pincode: customer.pincode,
        },
      };

      await createOrderApi(newOrder).catch(() => null);
      setOrders((prev) => [newOrder, ...prev]);
      clearCart();
      showToast("Order placed successfully!", "success");
      return newOrder;
    },
    [cart, clearCart, showToast]
  );

  return (
    <StoreContext.Provider
      value={{
        products,
        productsLoading,
        productsError,
        reloadProducts: loadCatalog,
        cart,
        cartCount,
        subtotal,
        discountTotal,
        wishlist,
        wishlistCount,
        orders,
        recentlyViewed,
        addToCart,
        updateQuantity,
        removeFromCart,
        clearCart,
        toggleWishlist,
        moveToWishlist,
        moveToCart,
        placeOrder,
        recordRecentlyViewed,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error("useStore must be used within StoreProvider");
  return ctx;
}
