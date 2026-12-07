import { useState } from "react";
import CartItemRow from "../components/cart/CartItemRow";
import OrderSummary from "../components/cart/OrderSummary";
import Breadcrumb from "../components/common/Breadcrumb";
import ConfirmDialog from "../components/common/ConfirmDialog";
import EmptyState from "../components/common/EmptyState";
import { CartIcon } from "../components/common/Icons";
import { useStore } from "../context/StoreContext";
import { useSeo } from "../hooks/useSeo";
import "./Cart.css";

export default function Cart() {
  const {
    cart,
    cartCount,
    subtotal,
    discountTotal,
    updateQuantity,
    removeFromCart,
    moveToWishlist,
  } = useStore();
  const [removingItem, setRemovingItem] = useState(null);

  useSeo({
    title: "Shopping Cart",
    description: "Review your ShopZone shopping cart items, quantities, and order summary.",
    canonicalPath: "/cart",
  });

  return (
    <main className="page-shell">
      <Breadcrumb items={[{ label: "Home", to: "/" }, { label: "Shopping Cart" }]} />

      <div className="sz-page-head">
        <h1>Shopping Cart</h1>
        {cartCount > 0 && (
          <p>{cartCount} {cartCount === 1 ? "item" : "items"} in your cart</p>
        )}
      </div>

      {cart.length === 0 ? (
        <EmptyState
          icon={<CartIcon size={26} />}
          title="Your shopping cart is empty"
          description="Browse our catalog to add electronics, fashion, or everyday essentials to your cart."
          actionLabel="Continue Shopping"
          actionTo="/products"
        />
      ) : (
        <div className="sz-cart-layout">
          <section className="sz-cart-items" aria-label="Cart items">
            {cart.map((item) => (
              <CartItemRow
                key={item.id}
                item={item}
                onUpdateQuantity={updateQuantity}
                onMoveToWishlist={moveToWishlist}
                onRequestRemove={setRemovingItem}
              />
            ))}
          </section>

          <OrderSummary
            itemCount={cartCount}
            subtotal={subtotal}
            discount={discountTotal}
            shippingCost={0}
          >
            <div className="sz-coupon-box">
              <label htmlFor="cart-coupon" className="sz-coupon-box__label">
                Promo Code
              </label>
              <div className="sz-coupon-box__row">
                <input
                  id="cart-coupon"
                  type="text"
                  className="sz-input"
                  placeholder="Backend validation unavailable"
                  disabled
                />
                <button type="button" className="sz-btn sz-btn--secondary sz-btn--sm" disabled>
                  Apply
                </button>
              </div>
              <small className="sz-coupon-box__hint">
                Coupon validation will activate once connected to backend pricing APIs.
              </small>
            </div>
          </OrderSummary>
        </div>
      )}

      {removingItem && (
        <ConfirmDialog
          title="Remove item from cart?"
          message={`Are you sure you want to remove "${removingItem.name}" from your shopping cart?`}
          confirmLabel="Remove Item"
          onConfirm={() => {
            removeFromCart(removingItem.id);
            setRemovingItem(null);
          }}
          onCancel={() => setRemovingItem(null)}
        />
      )}
    </main>
  );
}
