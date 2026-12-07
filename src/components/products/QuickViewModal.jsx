import { useState } from "react";
import { Link } from "react-router-dom";
import { useStore } from "../../context/StoreContext";
import Button from "../common/Button";
import CatalogImage from "../common/CatalogImage";
import { CartIcon, HeartIcon } from "../common/Icons";
import Modal from "../common/Modal";
import PriceDisplay from "../common/PriceDisplay";
import QuantitySelector from "../common/QuantitySelector";

export default function QuickViewModal({ product, onClose }) {
  const { addToCart, wishlist, toggleWishlist } = useStore();
  const [quantity, setQuantity] = useState(1);

  if (!product) return null;
  const isSaved = wishlist.some((item) => item.id === product.id);
  const specs = Object.entries({
    Category: product.category,
    ...(product.brand ? { Brand: product.brand } : {}),
    ...product.specifications,
  });

  return (
    <Modal title={product.name} onClose={onClose} size="lg">
      <div className="sz-quickview">
        <div className="sz-quickview__media">
          <CatalogImage src={product.image} alt={product.name} className="sz-quickview__img" />
        </div>
        <div className="sz-quickview__info">
          <span className="sz-quickview__cat">{product.category}</span>
          {product.brand && <p className="sz-quickview__brand">Brand: {product.brand}</p>}
          <PriceDisplay price={product.price} originalPrice={product.originalPrice} size="lg" />
          {product.availability && <p className="sz-quickview__stock">{product.availability}</p>}
          {product.description && <p className="sz-quickview__desc">{product.description}</p>}

          <div className="sz-quickview__controls">
            <QuantitySelector
              value={quantity}
              itemName={product.name}
              onDecrease={() => setQuantity((q) => Math.max(1, q - 1))}
              onIncrease={() => setQuantity((q) => Math.min(10, q + 1))}
            />
            <Button
              variant="primary"
              onClick={() => {
                addToCart(product, quantity);
                onClose();
              }}
            >
              <CartIcon size={16} />
              Add to cart
            </Button>
            <Button
              variant="secondary"
              aria-pressed={isSaved}
              onClick={() => toggleWishlist(product)}
            >
              <HeartIcon size={16} filled={isSaved} />
              {isSaved ? "Saved" : "Wishlist"}
            </Button>
          </div>

          {specs.length > 0 && (
            <dl className="sz-quickview__specs">
              {specs.slice(0, 4).map(([label, value]) => (
                <div key={label}>
                  <dt>{label}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>
          )}

          <Link to={`/product/${product.id}`} className="sz-quickview__full" onClick={onClose}>
            View full product details
          </Link>
        </div>
      </div>
    </Modal>
  );
}
