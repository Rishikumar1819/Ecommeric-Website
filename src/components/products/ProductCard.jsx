import { Link } from "react-router-dom";
import Button from "../common/Button";
import CatalogImage from "../common/CatalogImage";
import { CartIcon, EyeIcon, HeartIcon, StarIcon, TrashIcon } from "../common/Icons";
import PriceDisplay from "../common/PriceDisplay";
import "./Products.css";

export default function ProductCard({
  item,
  wishlist = [],
  toggleWishlist,
  addToCart,
  onQuickView,
  saved = false,
  heading: Heading = "h2",
  viewMode = "grid",
}) {
  const isSaved = wishlist.some((product) => product.id === item.id);
  const hasRealRating = Number.isFinite(item.rating) && Number.isFinite(item.reviewCount) && item.reviewCount > 0;
  const outOfStock = item.stock === 0;

  return (
    <article className={`sz-card ${viewMode === "list" ? "sz-card--list" : ""}`}>
      <div className="sz-card__media">
        <Link
          to={`/product/${item.id}`}
          className="sz-card__img-link"
          aria-label={`View ${item.name} details`}
        >
          <CatalogImage
            src={item.image}
            alt={item.name}
            className="sz-card__img"
            loading="lazy"
            decoding="async"
          />
        </Link>

        {!saved && (
          <button
            type="button"
            className={`sz-card__wish ${isSaved ? "is-active" : ""}`}
            aria-label={isSaved ? `Remove ${item.name} from wishlist` : `Add ${item.name} to wishlist`}
            aria-pressed={isSaved}
            onClick={() => toggleWishlist(item)}
          >
            <HeartIcon size={17} filled={isSaved} />
          </button>
        )}

        {onQuickView && (
          <button
            type="button"
            className="sz-card__quickview"
            aria-label={`Quick view ${item.name}`}
            onClick={() => onQuickView(item)}
          >
            <EyeIcon size={15} />
            <span>Quick view</span>
          </button>
        )}
      </div>

      <div className="sz-card__body">
        <div className="sz-card__meta-top">
          <span className="sz-card__category">{item.category}</span>
          {item.brand && <span className="sz-card__brand">{item.brand}</span>}
        </div>

        <Heading className="sz-card__title">
          <Link to={`/product/${item.id}`}>{item.name}</Link>
        </Heading>

        {viewMode === "list" && item.description && (
          <p className="sz-card__desc">{item.description}</p>
        )}

        {hasRealRating && (
          <div className="sz-card__rating" aria-label={`Rated ${item.rating} out of 5 from ${item.reviewCount} reviews`}>
            <StarIcon size={14} filled />
            <span>{item.rating}</span>
            <small>({item.reviewCount})</small>
          </div>
        )}

        <PriceDisplay price={item.price} originalPrice={item.originalPrice} size="md" />

        {item.availability && (
          <p className={`sz-card__stock ${outOfStock ? "is-out" : ""}`}>{item.availability}</p>
        )}

        <div className="sz-card__actions">
          <Button
            variant={saved ? "primary" : "soft"}
            disabled={outOfStock}
            className="sz-card__cart-btn"
            onClick={() => {
              addToCart(item);
              if (saved) toggleWishlist(item);
            }}
          >
            <CartIcon size={16} />
            <span>{outOfStock ? "Out of stock" : saved ? "Move to cart" : "Add to cart"}</span>
          </Button>

          {saved ? (
            <Button
              variant="secondary"
              aria-label={`Remove ${item.name} from wishlist`}
              onClick={() => toggleWishlist(item)}
            >
              <TrashIcon size={16} />
              <span>Remove</span>
            </Button>
          ) : (
            <Button variant="secondary" to={`/product/${item.id}`} className="sz-card__details-btn">
              Details
            </Button>
          )}
        </div>
      </div>
    </article>
  );
}
