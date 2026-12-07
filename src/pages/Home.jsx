import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import Button from "../components/common/Button";
import CatalogImage from "../components/common/CatalogImage";
import ErrorState from "../components/common/ErrorState";
import {
  ArrowRightIcon,
  MailIcon,
  PackageIcon,
  ShieldIcon,
  TruckIcon,
} from "../components/common/Icons";
import { ProductCardSkeleton } from "../components/common/Skeleton";
import ProductGrid from "../components/products/ProductGrid";
import { APP_CONFIG } from "../constants/config";
import { useStore } from "../context/StoreContext";
import { useToast } from "../context/ToastContext";
import { useSeo } from "../hooks/useSeo";
import { catalogLink, formatPrice } from "../utils/formatters";
import { readJsonStorage, writeJsonStorage } from "../utils/storage";
import { isValidEmail } from "../utils/validators";
import "./Home.css";

export default function Home() {
  const { products, productsLoading, productsError, reloadProducts, recentlyViewed } = useStore();
  const { showToast } = useToast();
  const [newsEmail, setNewsEmail] = useState("");
  const [newsSubscribed, setNewsSubscribed] = useState(() =>
    readJsonStorage(APP_CONFIG.storageKeys.newsletter, "")
  );

  useSeo({
    title: "Modern Online Store for Electronics, Fashion & Essentials",
    description:
      "Shop curated electronics, mobiles, fashion, accessories, and everyday home essentials on ShopZone.",
    canonicalPath: "/",
  });

  const sections = useMemo(() => {
    const byCategory = (cat) => products.filter((p) => p.category === cat);
    const featured = products.filter((p) => p.isFeatured);
    const trending = products.filter((p) => p.isTrending);
    const bestSellers = products.filter((p) => p.isBestSeller);
    const newArrivals = products.filter((p) => p.isNewArrival);
    const discounted = products.filter((p) => p.originalPrice > p.price);
    const deals = discounted.length > 0 ? discounted : products.filter((p) => p.price <= 2500);

    const categoryCards = [
      "Electronics",
      "Mobiles",
      "Fashion",
      "Accessories",
      "Home",
      "Beauty",
    ]
      .map((cat) => {
        const sample = byCategory(cat)[0];
        return sample ? { category: cat, image: sample.image, count: byCategory(cat).length } : null;
      })
      .filter(Boolean);

    const recentCategories = new Set(recentlyViewed.map((p) => p.category));
    const recentIds = new Set(recentlyViewed.map((p) => p.id));
    const recommended =
      recentCategories.size > 0
        ? products.filter((p) => recentCategories.has(p.category) && !recentIds.has(p.id)).slice(0, 4)
        : products.filter((p) => [13, 6, 18, 26].includes(p.id));

    return {
      heroProduct: products.find((p) => p.id === 2) || products[0],
      categoryCards,
      featured: (featured.length ? featured : products).slice(0, 4),
      trending: (trending.length ? trending : products.slice(4)).slice(0, 4),
      bestSellers: (bestSellers.length ? bestSellers : products.slice(8)).slice(0, 4),
      newArrivals: (newArrivals.length ? newArrivals : products.slice(12)).slice(0, 4),
      deals: deals.slice(0, 4),
      electronics: byCategory("Electronics").slice(0, 4),
      fashion: byCategory("Fashion").slice(0, 4),
      accessories: [...byCategory("Accessories"), ...byCategory("Travel")].slice(0, 4),
      recommended: (recommended.length ? recommended : products.slice(0, 4)).slice(0, 4),
    };
  }, [products, recentlyViewed]);

  function submitNewsletter(event) {
    event.preventDefault();
    if (!isValidEmail(newsEmail)) {
      showToast("Please enter a valid email address", "error");
      return;
    }
    const clean = newsEmail.trim();
    writeJsonStorage(APP_CONFIG.storageKeys.newsletter, clean);
    setNewsSubscribed(clean);
    setNewsEmail("");
    showToast("Subscribed to catalog updates", "success");
  }

  return (
    <main className="sz-home">
      {/* Full-width Promotional Hero */}
      <section className="sz-hero" aria-labelledby="hero-heading">
        <div className="container sz-hero__inner">
          <div className="sz-hero__content">
            <span className="sz-hero__eyebrow">Curated Storefront</span>
            <h1 id="hero-heading">Everyday tech, fashion, and home essentials built to last.</h1>
            <p className="sz-hero__subtitle">
              Discover handpicked smartphones, audio gear, wardrobe staples, and modern living essentials with transparent pricing and Cash on Delivery checkout.
            </p>
            <div className="sz-hero__cta">
              <Button to="/products" size="lg" variant="primary">
                Shop Now <ArrowRightIcon size={17} />
              </Button>
              <Button to={catalogLink({ category: "Electronics" })} size="lg" variant="secondary">
                Explore Collection
              </Button>
            </div>
          </div>

          {sections.heroProduct && (
            <Link to={`/product/${sections.heroProduct.id}`} className="sz-hero__spotlight">
              <span className="sz-hero__spotlight-tag">Spotlight</span>
              <CatalogImage
                src={sections.heroProduct.image}
                alt={sections.heroProduct.name}
                className="sz-hero__spotlight-img"
                fetchPriority="high"
              />
              <div className="sz-hero__spotlight-meta">
                <div>
                  <strong>{sections.heroProduct.name}</strong>
                  <small>{sections.heroProduct.category}</small>
                </div>
                <span className="sz-hero__spotlight-price">
                  {formatPrice(sections.heroProduct.price)}
                </span>
              </div>
            </Link>
          )}
        </div>
      </section>

      <div className="container sz-home__body">
        {/* Service Highlights */}
        <section className="sz-services-bar" aria-label="Customer service highlights">
          <div className="sz-service-tile">
            <TruckIcon size={22} />
            <div>
              <strong>Free Standard Shipping</strong>
              <span>Included at checkout across catalog orders</span>
            </div>
          </div>
          <div className="sz-service-tile">
            <PackageIcon size={22} />
            <div>
              <strong>Cash on Delivery</strong>
              <span>Pay conveniently when your order arrives</span>
            </div>
          </div>
          <div className="sz-service-tile">
            <ShieldIcon size={22} />
            <div>
              <strong>Transparent Order Tracking</strong>
              <span>Review every placed order in My Orders</span>
            </div>
          </div>
        </section>

        {productsError && (
          <ErrorState
            title="Could not load catalog"
            message={productsError}
            onRetry={reloadProducts}
          />
        )}

        {productsLoading ? (
          <section className="sz-home-section" aria-label="Loading products">
            <div className="sz-products-grid">
              {[1, 2, 3, 4].map((n) => (
                <ProductCardSkeleton key={n} />
              ))}
            </div>
          </section>
        ) : (
          <>
            {/* Shop by Category */}
            <section className="sz-home-section" aria-labelledby="cat-heading">
              <div className="sz-section-head">
                <div>
                  <h2 id="cat-heading">Shop by Category</h2>
                  <p>Jump straight into our curated departments.</p>
                </div>
                <Link to="/products" className="sz-section-link">
                  View all categories <ArrowRightIcon size={15} />
                </Link>
              </div>
              <div className="sz-category-grid">
                {sections.categoryCards.map(({ category, image, count }) => (
                  <Link
                    key={category}
                    to={catalogLink({ category })}
                    className="sz-category-card"
                  >
                    <div className="sz-category-card__img-wrap">
                      <CatalogImage src={image} alt="" loading="lazy" />
                    </div>
                    <strong>{category}</strong>
                    <small>{count} {count === 1 ? "item" : "items"}</small>
                  </Link>
                ))}
              </div>
            </section>

            {/* Featured Products */}
            <ProductSection
              id="featured-heading"
              title="Featured Products"
              subtitle="Signature items selected from across the catalog."
              linkTo="/products"
              items={sections.featured}
            />

            {/* Dual Promotional Collection Banners */}
            <section className="sz-promo-grid" aria-label="Featured collections">
              <article className="sz-promo-card sz-promo-card--dark">
                <span className="sz-promo-card__tag">Tech &amp; Audio</span>
                <h3>Upgrade your workspace &amp; everyday carry</h3>
                <p>Laptops, smartphones, headphones, and mechanical keyboards.</p>
                <Button to={catalogLink({ category: "Electronics" })} variant="primary" size="sm">
                  Shop Electronics
                </Button>
              </article>

              <article className="sz-promo-card sz-promo-card--light">
                <span className="sz-promo-card__tag">Value Picks</span>
                <h3>Everyday essentials under ₹2,500</h3>
                <p>Explore practical accessories, apparel, and fitness gear.</p>
                <Button to={catalogLink({ max: "2500", sort: "low" })} variant="secondary" size="sm">
                  Explore Deals
                </Button>
              </article>
            </section>

            {/* Deals and Offers */}
            <ProductSection
              id="deals-heading"
              title="Deals & Value Picks"
              subtitle="Accessible everyday essentials priced under ₹2,500."
              linkTo={catalogLink({ max: "2500", sort: "low" })}
              items={sections.deals}
            />

            {/* Trending Products */}
            <ProductSection
              id="trending-heading"
              title="Trending Products"
              subtitle="Popular picks across mobiles, lifestyle, and workspace gear."
              linkTo="/products"
              items={sections.trending}
            />

            {/* Best Sellers */}
            <ProductSection
              id="bestsellers-heading"
              title="Best Sellers"
              subtitle="Customer-favorite essentials ready to add to your cart."
              linkTo="/products"
              items={sections.bestSellers}
            />

            {/* New Arrivals */}
            <ProductSection
              id="newarrivals-heading"
              title="New Arrivals"
              subtitle="Fresh additions across tech, fashion, and photography."
              linkTo="/products"
              items={sections.newArrivals}
            />

            {/* Electronics Collection */}
            <ProductSection
              id="electronics-heading"
              title="Electronics Collection"
              subtitle="Audio, computing, wearables, and connected hardware."
              linkTo={catalogLink({ category: "Electronics" })}
              items={sections.electronics}
            />

            {/* Fashion Collection */}
            <ProductSection
              id="fashion-heading"
              title="Fashion Collection"
              subtitle="Footwear, outerwear, and everyday wardrobe staples."
              linkTo={catalogLink({ category: "Fashion" })}
              items={sections.fashion}
            />

            {/* Accessories Collection */}
            <ProductSection
              id="accessories-heading"
              title="Accessories & Travel Collection"
              subtitle="Backpacks, watches, and travel carry built for daily movement."
              linkTo={catalogLink({ category: "Accessories" })}
              items={sections.accessories}
            />

            {/* Recommended Products */}
            <ProductSection
              id="recommended-heading"
              title="Recommended For You"
              subtitle={
                recentlyViewed.length > 0
                  ? "Inspired by categories you recently explored."
                  : "Curated picks across top departments."
              }
              linkTo="/products"
              items={sections.recommended}
            />

            {/* Recently Viewed Products */}
            {recentlyViewed.length > 0 && (
              <ProductSection
                id="recent-heading"
                title="Recently Viewed"
                subtitle="Quickly return to products you looked at."
                linkTo="/products"
                items={recentlyViewed.slice(0, 4)}
              />
            )}
          </>
        )}

        {/* Newsletter Section */}
        <section className="sz-home-newsletter" aria-labelledby="newsletter-heading">
          <div>
            <h2 id="newsletter-heading">Get notified on new ShopZone releases</h2>
            <p>Save your email preference locally for upcoming catalog drops and collection launches.</p>
          </div>
          <form onSubmit={submitNewsletter} className="sz-home-newsletter__form">
            <input
              type="email"
              aria-label="Email address for updates"
              placeholder="Enter your email address"
              value={newsEmail}
              onChange={(e) => setNewsEmail(e.target.value)}
            />
            <Button type="submit" variant="primary">
              <MailIcon size={16} /> Subscribe
            </Button>
          </form>
          {newsSubscribed && (
            <p className="sz-home-newsletter__status">
              Active local preference: {newsSubscribed}
            </p>
          )}
        </section>
      </div>
    </main>
  );
}

function ProductSection({ id, title, subtitle, linkTo, items }) {
  if (!items || items.length === 0) return null;
  return (
    <section className="sz-home-section" aria-labelledby={id}>
      <div className="sz-section-head">
        <div>
          <h2 id={id}>{title}</h2>
          {subtitle && <p>{subtitle}</p>}
        </div>
        <Link to={linkTo} className="sz-section-link">
          Explore all <ArrowRightIcon size={15} />
        </Link>
      </div>
      <ProductGrid items={items} heading="h3" />
    </section>
  );
}
