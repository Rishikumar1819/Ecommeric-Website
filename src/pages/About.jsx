import Breadcrumb from "../components/common/Breadcrumb";
import Button from "../components/common/Button";
import { PackageIcon, ShieldIcon, TruckIcon } from "../components/common/Icons";
import { useSeo } from "../hooks/useSeo";
import "./StaticPages.css";

export default function About() {
  useSeo({
    title: "About ShopZone",
    description: "Learn about the ShopZone storefront architecture, catalog philosophy, and shopping experience.",
    canonicalPath: "/about",
  });

  return (
    <main className="page-shell page-shell--narrow">
      <Breadcrumb items={[{ label: "Home", to: "/" }, { label: "About Us" }]} />
      <article className="sz-static-card">
        <header className="sz-static-hero">
          <span className="sz-static-eyebrow">About ShopZone</span>
          <h1>Built for clear, dependable everyday shopping.</h1>
          <p>
            ShopZone brings together curated electronics, mobiles, fashion, accessories, beauty, and home living products in one clean storefront.
          </p>
        </header>

        <div className="sz-static-grid">
          <section className="sz-static-tile">
            <TruckIcon size={22} />
            <h2>Straightforward Fulfillment</h2>
            <p>Clear product pricing, free standard shipping calculation at checkout, and Cash on Delivery support.</p>
          </section>
          <section className="sz-static-tile">
            <ShieldIcon size={22} />
            <h2>Honest Information</h2>
            <p>We only display verified product details and supported payment methods without artificial reviews or hidden fees.</p>
          </section>
          <section className="sz-static-tile">
            <PackageIcon size={22} />
            <h2>API-Ready Platform</h2>
            <p>Designed cleanly with React, reusable components, and a dedicated service layer ready for Node.js, Express, and MySQL.</p>
          </section>
        </div>

        <div className="sz-static-cta">
          <Button to="/products" variant="primary">Browse Catalog</Button>
          <Button to="/contact" variant="secondary">Contact Support</Button>
        </div>
      </article>
    </main>
  );
}
