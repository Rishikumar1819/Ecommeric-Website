import { Link } from "react-router-dom";
import { APP_CONFIG } from "../../constants/config";
import { formatPrice } from "../../utils/formatters";
import CatalogImage from "../common/CatalogImage";
import { HeartIcon, TrashIcon } from "../common/Icons";
import QuantitySelector from "../common/QuantitySelector";

export default function CartItemRow({ item, onUpdateQuantity, onMoveToWishlist, onRequestRemove }) {
  return (
    <article className="sz-cart-item">
      <Link to={`/product/${item.id}`} className="sz-cart-item__media" aria-label={`View ${item.name}`}>
        <CatalogImage src={item.image} alt={item.name} loading="lazy" />
      </Link>

      <div className="sz-cart-item__body">
        <div className="sz-cart-item__top">
          <div>
            <span className="sz-cart-item__cat">{item.category}</span>
            <h2 className="sz-cart-item__title">
              <Link to={`/product/${item.id}`}>{item.name}</Link>
            </h2>
            {item.selectedVariant && (
              <p className="sz-cart-item__variant">Option: {item.selectedVariant}</p>
            )}
          </div>
          <div className="sz-cart-item__line-total">
            <small>Item Subtotal</small>
            <strong>{formatPrice(item.price * item.quantity)}</strong>
          </div>
        </div>

        <p className="sz-cart-item__unit">{formatPrice(item.price)} each</p>

        <div className="sz-cart-item__controls">
          <QuantitySelector
            value={item.quantity}
            itemName={item.name}
            max={APP_CONFIG.maxCartQuantity}
            onDecrease={() => onUpdateQuantity(item.id, -1)}
            onIncrease={() => onUpdateQuantity(item.id, 1)}
          />

          <div className="sz-cart-item__links">
            <button
              type="button"
              className="sz-cart-action-btn"
              onClick={() => onMoveToWishlist(item)}
            >
              <HeartIcon size={15} /> Move to wishlist
            </button>
            <button
              type="button"
              className="sz-cart-action-btn is-danger"
              onClick={() => onRequestRemove(item)}
            >
              <TrashIcon size={15} /> Remove
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}
