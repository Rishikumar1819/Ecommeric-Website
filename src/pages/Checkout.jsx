import { useRef, useState } from "react";
import Breadcrumb from "../components/common/Breadcrumb";
import Button from "../components/common/Button";
import CatalogImage from "../components/common/CatalogImage";
import EmptyState from "../components/common/EmptyState";
import { CartIcon, CheckIcon, LockIcon } from "../components/common/Icons";
import Input from "../components/common/Input";
import CheckoutSteps from "../components/checkout/CheckoutSteps";
import { APP_CONFIG } from "../constants/config";
import { useAuth } from "../context/AuthContext";
import { useStore } from "../context/StoreContext";
import { useSeo } from "../hooks/useSeo";
import { formatPrice } from "../utils/formatters";
import { isValidEmail, isValidPhone, isValidPincode } from "../utils/validators";
import "./Checkout.css";

const CHECKOUT_STEPS = [
  "Customer Information",
  "Delivery Address",
  "Payment Method",
  "Order Review",
  "Confirmation",
];

function OrderItemsList({ items }) {
  return (
    <ul className="sz-checkout-items">
      {items.map((item) => (
        <li key={item.id}>
          <CatalogImage src={item.image} alt="" className="sz-checkout-items__img" loading="lazy" />
          <div className="sz-checkout-items__meta">
            <strong>{item.name}</strong>
            <small>Qty {item.quantity} &middot; {formatPrice(item.price)} each</small>
          </div>
          <strong className="sz-checkout-items__price">
            {formatPrice(item.price * item.quantity)}
          </strong>
        </li>
      ))}
    </ul>
  );
}

export default function Checkout() {
  const { cart, subtotal, discountTotal, placeOrder } = useStore();
  const { user, addresses } = useAuth();

  const defaultAddr = addresses.find((a) => a.isDefault) || addresses[0];

  const [step, setStep] = useState(0);
  const [submitting, setSubmitting] = useState(false);
  const [placedOrder, setPlacedOrder] = useState(null);
  const [fieldErrors, setFieldErrors] = useState({});
  const [formError, setFormError] = useState("");
  const headingRef = useRef(null);

  const [form, setForm] = useState({
    name: user?.name ?? "",
    email: user?.email ?? "",
    phone: user?.phone ?? "",
    address: defaultAddr?.street ?? "",
    city: defaultAddr?.city ?? "",
    state: defaultAddr?.state ?? "",
    pincode: defaultAddr?.pincode ?? "",
    sameAsDelivery: true,
    billingAddress: "",
    billingCity: "",
    billingState: "",
    billingPincode: "",
    payment: "Cash on Delivery",
  });

  useSeo({
    title: placedOrder ? "Order Confirmed" : "Checkout",
    description: "Complete your ShopZone order with delivery details and Cash on Delivery checkout.",
    canonicalPath: "/checkout",
  });

  function updateField(name, value) {
    setForm((prev) => ({ ...prev, [name]: value }));
    setFieldErrors((prev) => ({ ...prev, [name]: "" }));
    setFormError("");
  }

  function applySavedAddress(addr) {
    setForm((prev) => ({
      ...prev,
      address: addr.street || "",
      city: addr.city || "",
      state: addr.state || "",
      pincode: addr.pincode || "",
    }));
    setFieldErrors({});
  }

  function focusHeading() {
    requestAnimationFrame(() => headingRef.current?.focus());
  }

  function validateStep(current) {
    const errors = {};
    if (current === 0) {
      if (!form.name.trim() || form.name.trim().length < 2) {
        errors.name = "Enter your full name (at least 2 characters).";
      }
      if (!isValidEmail(form.email)) {
        errors.email = "Enter a valid email address.";
      }
      if (!isValidPhone(form.phone)) {
        errors.phone = "Enter a valid 10-digit mobile number.";
      }
    } else if (current === 1) {
      if (!form.address.trim() || form.address.trim().length < 5) {
        errors.address = "Enter your street address.";
      }
      if (!form.city.trim()) errors.city = "Enter your city.";
      if (!form.state.trim()) errors.state = "Enter your state.";
      if (!isValidPincode(form.pincode)) errors.pincode = "Enter a 6-digit PIN code.";

      if (!form.sameAsDelivery) {
        if (!form.billingAddress.trim()) errors.billingAddress = "Enter billing street address.";
        if (!form.billingCity.trim()) errors.billingCity = "Enter billing city.";
        if (!form.billingState.trim()) errors.billingState = "Enter billing state.";
        if (!isValidPincode(form.billingPincode)) errors.billingPincode = "Enter a 6-digit billing PIN code.";
      }
    }
    setFieldErrors(errors);
    if (Object.keys(errors).length > 0) {
      setFormError("Please fix the highlighted fields before continuing.");
      return false;
    }
    return true;
  }

  function handleNext() {
    if (!validateStep(step)) return;
    setFormError("");
    setStep((s) => s + 1);
    focusHeading();
  }

  function handleBack() {
    setFormError("");
    setFieldErrors({});
    setStep((s) => Math.max(0, s - 1));
    focusHeading();
  }

  async function handleConfirmOrder(event) {
    event.preventDefault();
    if (submitting) return;
    if (step < 3) {
      handleNext();
      return;
    }

    setSubmitting(true);
    setFormError("");
    try {
      const result = await placeOrder(form);
      if (!result) {
        setFormError("Unable to place order. Verify your cart and payment method.");
        return;
      }
      setPlacedOrder(result);
      setStep(4);
      focusHeading();
    } finally {
      setSubmitting(false);
    }
  }

  if (placedOrder) {
    return (
      <main className="page-shell page-shell--narrow">
        <CheckoutSteps steps={CHECKOUT_STEPS} currentStep={4} />
        <section className="sz-order-confirmation" aria-labelledby="order-success-title">
          <div className="sz-order-confirmation__badge" aria-hidden="true">
            <CheckIcon size={28} />
          </div>
          <h1 id="order-success-title" ref={headingRef} tabIndex={-1}>
            Order Confirmed
          </h1>
          <p className="sz-order-confirmation__sub">
            Thank you, <strong>{placedOrder.customer?.name || form.name}</strong>. Your order{" "}
            <strong>#{placedOrder.id}</strong> has been recorded.
          </p>

          <div className="sz-order-confirmation__grid">
            <div>
              <h2>Delivery Details</h2>
              <p>
                {form.name}<br />
                {form.address}<br />
                {form.city}, {form.state} {form.pincode}<br />
                {form.phone} &middot; {form.email}
              </p>
            </div>
            <div>
              <h2>Payment &amp; Total</h2>
              <p>
                Method: <strong>{placedOrder.payment}</strong><br />
                Status: <strong>{placedOrder.status}</strong><br />
                Total Payable: <strong>{formatPrice(placedOrder.total)}</strong>
              </p>
            </div>
          </div>

          <h2>Purchased Items</h2>
          <OrderItemsList items={placedOrder.items} />

          <div className="sz-order-confirmation__actions">
            <Button to="/orders" variant="primary" size="lg">
              View My Orders
            </Button>
            <Button to="/products" variant="secondary" size="lg">
              Continue Shopping
            </Button>
          </div>
        </section>
      </main>
    );
  }

  if (cart.length === 0) {
    return (
      <main className="page-shell">
        <Breadcrumb items={[{ label: "Home", to: "/" }, { label: "Cart", to: "/cart" }, { label: "Checkout" }]} />
        <EmptyState
          icon={<CartIcon size={26} />}
          title="Your cart is empty"
          description="Add products to your cart before proceeding to checkout."
          actionLabel="Browse Products"
          actionTo="/products"
        />
      </main>
    );
  }

  return (
    <main className="page-shell">
      <Breadcrumb items={[{ label: "Home", to: "/" }, { label: "Cart", to: "/cart" }, { label: "Checkout" }]} />
      <header className="sz-page-head">
        <h1>Checkout</h1>
        <p>Step {step + 1} of 4</p>
      </header>

      <CheckoutSteps steps={CHECKOUT_STEPS} currentStep={step} />

      <div className="sz-checkout-layout">
        <form className="sz-checkout-card" onSubmit={handleConfirmOrder} noValidate aria-busy={submitting}>
          <h2 ref={headingRef} tabIndex={-1} className="sz-checkout-card__title">
            {CHECKOUT_STEPS[step]}
          </h2>

          {formError && (
            <div className="sz-alert-error" role="alert">
              {formError}
            </div>
          )}

          {step === 0 && (
            <div className="sz-checkout-fields">
              <Input
                label="Full Name"
                name="name"
                autoComplete="name"
                required
                value={form.name}
                error={fieldErrors.name}
                onChange={(e) => updateField("name", e.target.value)}
              />
              <Input
                label="Email Address"
                name="email"
                type="email"
                autoComplete="email"
                required
                value={form.email}
                error={fieldErrors.email}
                onChange={(e) => updateField("email", e.target.value)}
              />
              <Input
                label="Mobile Number"
                name="phone"
                type="tel"
                inputMode="numeric"
                maxLength={10}
                autoComplete="tel-national"
                hint="10-digit mobile number for delivery updates"
                required
                value={form.phone}
                error={fieldErrors.phone}
                onChange={(e) => updateField("phone", e.target.value.replace(/\D/g, ""))}
              />
            </div>
          )}

          {step === 1 && (
            <div className="sz-checkout-address-step">
              {addresses.length > 0 && (
                <div className="sz-saved-addr-picker">
                  <span className="sz-pdp__label">Saved Addresses</span>
                  <div className="sz-saved-addr-list">
                    {addresses.map((addr) => (
                      <button
                        key={addr.id}
                        type="button"
                        className="sz-saved-addr-chip"
                        onClick={() => applySavedAddress(addr)}
                      >
                        <strong>{addr.label || "Saved Address"}</strong>
                        <small>{addr.street}, {addr.city} {addr.pincode}</small>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              <div className="sz-checkout-fields sz-checkout-fields--two">
                <Input
                  label="Street Address"
                  name="address"
                  autoComplete="street-address"
                  required
                  className="sz-span-full"
                  value={form.address}
                  error={fieldErrors.address}
                  onChange={(e) => updateField("address", e.target.value)}
                />
                <Input
                  label="City"
                  name="city"
                  autoComplete="address-level2"
                  required
                  value={form.city}
                  error={fieldErrors.city}
                  onChange={(e) => updateField("city", e.target.value)}
                />
                <Input
                  label="State"
                  name="state"
                  autoComplete="address-level1"
                  required
                  value={form.state}
                  error={fieldErrors.state}
                  onChange={(e) => updateField("state", e.target.value)}
                />
                <Input
                  label="PIN Code"
                  name="pincode"
                  inputMode="numeric"
                  maxLength={6}
                  autoComplete="postal-code"
                  hint="6-digit postal PIN code"
                  required
                  value={form.pincode}
                  error={fieldErrors.pincode}
                  onChange={(e) => updateField("pincode", e.target.value.replace(/\D/g, ""))}
                />
              </div>

              <label className="sz-checkbox-row sz-billing-toggle">
                <input
                  type="checkbox"
                  checked={form.sameAsDelivery}
                  onChange={(e) => updateField("sameAsDelivery", e.target.checked)}
                />
                <span>Billing address is the same as delivery address</span>
              </label>

              {!form.sameAsDelivery && (
                <div className="sz-checkout-fields sz-checkout-fields--two">
                  <Input
                    label="Billing Street Address"
                    required
                    className="sz-span-full"
                    value={form.billingAddress}
                    error={fieldErrors.billingAddress}
                    onChange={(e) => updateField("billingAddress", e.target.value)}
                  />
                  <Input
                    label="Billing City"
                    required
                    value={form.billingCity}
                    error={fieldErrors.billingCity}
                    onChange={(e) => updateField("billingCity", e.target.value)}
                  />
                  <Input
                    label="Billing State"
                    required
                    value={form.billingState}
                    error={fieldErrors.billingState}
                    onChange={(e) => updateField("billingState", e.target.value)}
                  />
                  <Input
                    label="Billing PIN Code"
                    inputMode="numeric"
                    maxLength={6}
                    required
                    value={form.billingPincode}
                    error={fieldErrors.billingPincode}
                    onChange={(e) => updateField("billingPincode", e.target.value.replace(/\D/g, ""))}
                  />
                </div>
              )}
            </div>
          )}

          {step === 2 && (
            <fieldset className="sz-payment-options">
              <legend className="sr-only">Choose payment method</legend>
              {APP_CONFIG.paymentMethods.map((method) => (
                <label
                  key={method.id}
                  className={`sz-payment-card ${method.enabled ? "is-selected" : "is-disabled"}`}
                >
                  <input
                    type="radio"
                    name="payment"
                    value={method.label}
                    checked={form.payment === method.label}
                    disabled={!method.enabled}
                    onChange={() => updateField("payment", method.label)}
                  />
                  <div>
                    <div className="sz-payment-card__head">
                      <strong>{method.label}</strong>
                      {!method.enabled && <span className="sz-pill-muted">Unavailable</span>}
                    </div>
                    <p>{method.description}</p>
                  </div>
                </label>
              ))}
              <p className="sz-payment-note">
                <LockIcon size={14} /> Online payment gateways are intentionally disabled until connected to a live backend payment processor.
              </p>
            </fieldset>
          )}

          {step === 3 && (
            <div className="sz-review-grid">
              <div className="sz-review-block">
                <h3>Customer</h3>
                <p>{form.name}<br />{form.email}<br />{form.phone}</p>
              </div>
              <div className="sz-review-block">
                <h3>Delivery Address</h3>
                <p>{form.address}<br />{form.city}, {form.state} {form.pincode}</p>
              </div>
              <div className="sz-review-block">
                <h3>Billing Address</h3>
                <p>
                  {form.sameAsDelivery
                    ? "Same as delivery address"
                    : `${form.billingAddress}, ${form.billingCity}, ${form.billingState} ${form.billingPincode}`}
                </p>
              </div>
              <div className="sz-review-block">
                <h3>Payment Method</h3>
                <p>{form.payment}</p>
              </div>
            </div>
          )}

          <div className="sz-checkout-actions">
            {step === 0 ? (
              <Button to="/cart" variant="secondary">Back to Cart</Button>
            ) : (
              <Button type="button" variant="secondary" onClick={handleBack} disabled={submitting}>
                Back
              </Button>
            )}

            <Button type="submit" variant="primary" size="lg" loading={submitting}>
              {submitting
                ? "Placing Order..."
                : step < 3
                ? `Continue to ${CHECKOUT_STEPS[step + 1]}`
                : "Place Order (Cash on Delivery)"}
            </Button>
          </div>
        </form>

        <aside className="sz-summary" aria-label="Order summary">
          <h2 className="sz-summary__title">Order Summary</h2>
          <OrderItemsList items={cart} />
          <div className="sz-summary__rows">
            <div className="sz-summary__row">
              <span>Subtotal</span>
              <span>{formatPrice(subtotal + discountTotal)}</span>
            </div>
            {discountTotal > 0 && (
              <div className="sz-summary__row sz-summary__row--discount">
                <span>Discount</span>
                <span>−{formatPrice(discountTotal)}</span>
              </div>
            )}
            <div className="sz-summary__row">
              <span>Shipping</span>
              <span>Free</span>
            </div>
          </div>
          <div className="sz-summary__total">
            <strong>Total Payable</strong>
            <strong>{formatPrice(subtotal)}</strong>
          </div>
        </aside>
      </div>
    </main>
  );
}
