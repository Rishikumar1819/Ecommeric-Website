import { formatPrice } from "../../utils/formatters";
import Button from "../common/Button";

export default function OrderSummary({
  itemCount,
  subtotal,
  discount = 0,
  shippingCost = 0,
  ctaTo = "/checkout",
  ctaLabel = "Proceed to Checkout",
  showContinue = true,
  children,
}) {
  const finalAmount = subtotal + shippingCost;

  return (
    <aside className="sz-summary" aria-label="Order summary">
      <h2 className="sz-summary__title">Order Summary</h2>

      <div className="sz-summary__rows">
        <div className="sz-summary__row">
          <span>Items ({itemCount})</span>
          <span>{formatPrice(subtotal + discount)}</span>
        </div>

        {discount > 0 && (
          <div className="sz-summary__row sz-summary__row--discount">
            <span>Catalog Discount</span>
            <span>−{formatPrice(discount)}</span>
          </div>
        )}

        <div className="sz-summary__row">
          <span>Shipping</span>
          <span>{shippingCost === 0 ? "Free" : formatPrice(shippingCost)}</span>
        </div>
      </div>

      {children}

      <div className="sz-summary__total">
        <strong>Total Payable</strong>
        <strong>{formatPrice(finalAmount)}</strong>
      </div>

      {ctaTo && (
        <Button to={ctaTo} variant="primary" size="lg" className="sz-summary__cta">
          {ctaLabel}
        </Button>
      )}

      {showContinue && (
        <Button to="/products" variant="ghost" className="sz-summary__continue">
          Continue Shopping
        </Button>
      )}
    </aside>
  );
}
