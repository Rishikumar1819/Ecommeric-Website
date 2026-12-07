import { useEffect, useMemo, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import Breadcrumb from "../components/common/Breadcrumb";
import Button from "../components/common/Button";
import CatalogImage from "../components/common/CatalogImage";
import EmptyState from "../components/common/EmptyState";
import {
  CartIcon,
  HeartIcon,
  RefreshIcon,
  ShieldIcon,
  StarIcon,
  TruckIcon,
  ZoomInIcon,
} from "../components/common/Icons";
import Modal from "../components/common/Modal";
import PriceDisplay from "../components/common/PriceDisplay";
import QuantitySelector from "../components/common/QuantitySelector";
import ProductGrid from "../components/products/ProductGrid";
import { APP_CONFIG } from "../constants/config";
import { useStore } from "../context/StoreContext";
import { useSeo } from "../hooks/useSeo";
import { catalogLink, formatPrice } from "../utils/formatters";
import "./ProductDetails.css";

export default function ProductDetails() {
  const { id } = useParams();
  const { products, productsLoading } = useStore();
  const product = products.find((item) => item.id === Number(id));

  if (productsLoading) {
    return (
      <main className="page-shell">
        <p role="status">Loading product details...</p>
      </main>
    );
  }

  if (!product) {
    return (
      <main className="page-shell">
        <EmptyState
          title="Product not found"
          description="The requested product may have been removed or the URL is incorrect."
          actionLabel="Browse all products"
          actionTo="/products"
        />
      </main>
    );
  }

  return <ProductView key={product.id} product={product} />;
}

function ProductView({ product }) {
  const navigate = useNavigate();
  const {
    products,
    addToCart,
    wishlist,
    toggleWishlist,
    recentlyViewed,
    recordRecentlyViewed,
  } = useStore();

  const [quantity, setQuantity] = useState(1);
  const [selectedImg, setSelectedImg] = useState(0);
  const [selectedVariant, setSelectedVariant] = useState(
    Array.isArray(product.variants) && product.variants.length > 0 ? product.variants[0] : null
  );
  const [zoomOpen, setZoomOpen] = useState(false);

  useEffect(() => {
    recordRecentlyViewed(product.id);
  }, [product.id, recordRecentlyViewed]);

  const structuredData = useMemo(
    () => ({
      "@context": "https://schema.org",
      "@type": "Product",
      name: product.name,
      category: product.category,
      description: product.description || `${product.name} in ${product.category}`,
      ...(product.brand ? { brand: { "@type": "Brand", name: product.brand } } : {}),
      offers: {
        "@type": "Offer",
        priceCurrency: APP_CONFIG.currencyCode,
        price: product.price,
      },
    }),
    [product]
  );

  useSeo({
    title: product.name,
    description: product.description || `Buy ${product.name} on ShopZone.`,
    canonicalPath: `/product/${product.id}`,
    structuredData,
  });

  const gallery = [product.image, ...(product.images ?? [])].filter(Boolean);
  const isSaved = wishlist.some((item) => item.id === product.id);
  const outOfStock = product.stock === 0;
  const hasRealRating =
    Number.isFinite(product.rating) &&
    Number.isFinite(product.reviewCount) &&
    product.reviewCount > 0;

  const specifications = Object.entries({
    Category: product.category,
    ...(product.brand ? { Brand: product.brand } : {}),
    ...product.specifications,
  });

  const related = useMemo(
    () =>
      products
        .filter((item) => item.id !== product.id && item.category === product.category)
        .slice(0, 4),
    [products, product]
  );

  const similar = useMemo(() => {
    const relatedIds = new Set(related.map((r) => r.id));
    return products
      .filter(
        (item) =>
          item.id !== product.id &&
          !relatedIds.has(item.id) &&
          Math.abs(item.price - product.price) <= Math.max(product.price * 0.6, 2000)
      )
      .slice(0, 4);
  }, [products, product, related]);

  const otherRecentlyViewed = useMemo(
    () => recentlyViewed.filter((item) => item.id !== product.id).slice(0, 4),
    [recentlyViewed, product.id]
  );

  function handleAddToCart() {
    const itemToAdd = selectedVariant
      ? { ...product, selectedVariant }
      : product;
    addToCart(itemToAdd, quantity);
  }

  function handleBuyNow() {
    handleAddToCart();
    navigate("/checkout");
  }

  return (
    <main className="page-shell sz-pdp-page">
      <Breadcrumb
        items={[
          { label: "Home", to: "/" },
          { label: "Products", to: "/products" },
          { label: product.category, to: catalogLink({ category: product.category }) },
          { label: product.name },
        ]}
      />

      <article className="sz-pdp">
        <div className="sz-pdp__gallery">
          <div className="sz-pdp__stage">
            <button
              type="button"
              className="sz-pdp__zoom-trigger"
              aria-label={`Zoom ${product.name} image`}
              onClick={() => setZoomOpen(true)}
            >
              <CatalogImage
                src={gallery[selectedImg]}
                alt={product.name}
                className="sz-pdp__main-img"
              />
              <span className="sz-pdp__zoom-pill">
                <ZoomInIcon size={15} /> Zoom
              </span>
            </button>

            <button
              type="button"
              className={`sz-card__wish ${isSaved ? "is-active" : ""}`}
              aria-label={isSaved ? `Remove ${product.name} from wishlist` : `Save ${product.name} to wishlist`}
              aria-pressed={isSaved}
              onClick={() => toggleWishlist(product)}
            >
              <HeartIcon size={18} filled={isSaved} />
            </button>
          </div>

          {gallery.length > 1 && (
            <div className="sz-pdp__thumbs" role="group" aria-label="Product image thumbnails">
              {gallery.map((src, index) => (
                <button
                  key={`${src}-${index}`}
                  type="button"
                  aria-label={`View image ${index + 1}`}
                  aria-pressed={selectedImg === index}
                  onClick={() => setSelectedImg(index)}
                >
                  <CatalogImage src={src} alt="" />
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="sz-pdp__info">
          <div className="sz-pdp__badges">
            <Link to={catalogLink({ category: product.category })} className="sz-pdp__cat">
              {product.category}
            </Link>
            {product.brand && <span className="sz-pdp__brand">Brand: {product.brand}</span>}
          </div>

          <h1 className="sz-pdp__title">{product.name}</h1>

          {hasRealRating && (
            <div className="sz-pdp__rating">
              <StarIcon size={16} filled />
              <strong>{product.rating}</strong>
              <span>({product.reviewCount} verified reviews)</span>
            </div>
          )}

          <div className="sz-pdp__price-box">
            <PriceDisplay price={product.price} originalPrice={product.originalPrice} size="lg" />
            {product.availability && (
              <p className={`sz-pdp__stock ${outOfStock ? "is-out" : ""}`}>
                {product.availability}
              </p>
            )}
          </div>

          {product.description && <p className="sz-pdp__desc">{product.description}</p>}

          {Array.isArray(product.variants) && product.variants.length > 0 && (
            <div className="sz-pdp__variants" role="group" aria-label="Available options">
              <span className="sz-pdp__label">Select Option</span>
              <div className="sz-pdp__variant-list">
                {product.variants.map((variant) => (
                  <button
                    key={variant}
                    type="button"
                    className={`sz-variant-chip ${selectedVariant === variant ? "is-active" : ""}`}
                    aria-pressed={selectedVariant === variant}
                    onClick={() => setSelectedVariant(variant)}
                  >
                    {variant}
                  </button>
                ))}
              </div>
            </div>
          )}

          <div className="sz-pdp__purchase">
            <div className="sz-pdp__qty-row">
              <span className="sz-pdp__label">Quantity</span>
              <QuantitySelector
                value={quantity}
                itemName={product.name}
                max={Number.isFinite(product.stock) ? product.stock : APP_CONFIG.maxCartQuantity}
                onDecrease={() => setQuantity((q) => Math.max(1, q - 1))}
                onIncrease={() =>
                  setQuantity((q) =>
                    Math.min(
                      Number.isFinite(product.stock) ? product.stock : APP_CONFIG.maxCartQuantity,
                      q + 1
                    )
                  )
                }
              />
            </div>

            <div className="sz-pdp__cta-row">
              <Button
                variant="secondary"
                size="lg"
                disabled={outOfStock}
                onClick={handleAddToCart}
              >
                <CartIcon size={18} />
                {outOfStock ? "Out of stock" : "Add to Cart"}
              </Button>
              <Button
                variant="primary"
                size="lg"
                disabled={outOfStock}
                onClick={handleBuyNow}
              >
                Buy Now
              </Button>
              <Button
                variant="ghost"
                size="lg"
                aria-pressed={isSaved}
                onClick={() => toggleWishlist(product)}
              >
                <HeartIcon size={18} filled={isSaved} />
                {isSaved ? "Saved" : "Wishlist"}
              </Button>
            </div>
          </div>

          <div className="sz-pdp__assurances">
            <div>
              <TruckIcon size={18} />
              <div>
                <strong>Delivery &amp; Shipping</strong>
                <span>
                  {product.delivery
                    ? product.delivery
                    : "Free standard shipping configured at checkout. Cash on Delivery supported."}
                </span>
              </div>
            </div>
            <div>
              <RefreshIcon size={18} />
              <div>
                <strong>Returns</strong>
                <span>
                  Review our <Link to="/return-policy">Return &amp; Refund Policy</Link> (draft pending business sign-off).
                </span>
              </div>
            </div>
            <div>
              <ShieldIcon size={18} />
              <div>
                <strong>Order Transparency</strong>
                <span>
                  Total payable amount is calculated upfront with zero hidden charges.
                </span>
              </div>
            </div>
          </div>

          <section className="sz-pdp__specs" aria-labelledby="specs-heading">
            <h2 id="specs-heading">Product Specifications</h2>
            <dl>
              {specifications.map(([name, value]) => (
                <div key={name}>
                  <dt>{name}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>
          </section>
        </div>
      </article>

      {related.length > 0 && (
        <section className="sz-pdp-section" aria-labelledby="related-heading">
          <div className="sz-section-head">
            <h2 id="related-heading">Related Products</h2>
            <Link to={catalogLink({ category: product.category })} className="sz-section-link">
              More in {product.category}
            </Link>
          </div>
          <ProductGrid items={related} heading="h3" />
        </section>
      )}

      {similar.length > 0 && (
        <section className="sz-pdp-section" aria-labelledby="similar-heading">
          <div className="sz-section-head">
            <h2 id="similar-heading">Similar Price Range</h2>
          </div>
          <ProductGrid items={similar} heading="h3" />
        </section>
      )}

      {otherRecentlyViewed.length > 0 && (
        <section className="sz-pdp-section" aria-labelledby="pdp-recent-heading">
          <div className="sz-section-head">
            <h2 id="pdp-recent-heading">Recently Viewed</h2>
          </div>
          <ProductGrid items={otherRecentlyViewed} heading="h3" />
        </section>
      )}

      {/* Sticky Mobile Purchase Bar */}
      <div className="sz-pdp-sticky-bar" aria-label="Quick purchase actions">
        <div className="sz-pdp-sticky-bar__price">
          <small>{product.name}</small>
          <strong>{formatPrice(product.price)}</strong>
        </div>
        <Button variant="secondary" size="sm" disabled={outOfStock} onClick={handleAddToCart}>
          Add to Cart
        </Button>
        <Button variant="primary" size="sm" disabled={outOfStock} onClick={handleBuyNow}>
          Buy Now
        </Button>
      </div>

      {zoomOpen && (
        <Modal title={product.name} onClose={() => setZoomOpen(false)} size="lg">
          <CatalogImage
            src={gallery[selectedImg]}
            alt={product.name}
            className="sz-pdp__zoom-img"
          />
        </Modal>
      )}
    </main>
  );
}
