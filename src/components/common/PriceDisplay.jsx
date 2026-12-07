import { calculateDiscountPercent, formatPrice } from "../../utils/formatters";

export default function PriceDisplay({ price, originalPrice, size = "md" }) {
  const discountPct = calculateDiscountPercent(price, originalPrice);

  return (
    <div className={`sz-price sz-price--${size}`}>
      <span className="sz-price__current">{formatPrice(price)}</span>
      {discountPct > 0 && (
        <>
          <del className="sz-price__original">{formatPrice(originalPrice)}</del>
          <span className="sz-price__badge">{discountPct}% off</span>
        </>
      )}
    </div>
  );
}
