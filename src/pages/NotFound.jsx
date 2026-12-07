import Button from "../components/common/Button";
import { SearchIcon } from "../components/common/Icons";
import { useSeo } from "../hooks/useSeo";
import "./StaticPages.css";

export default function NotFound() {
  useSeo({
    title: "Page Not Found",
    description: "The requested ShopZone page could not be found.",
  });

  return (
    <main className="page-shell page-shell--narrow">
      <div className="sz-empty-state">
        <div className="sz-empty-state__icon" aria-hidden="true">
          <SearchIcon size={26} />
        </div>
        <h1>404 — Page not found</h1>
        <p className="sz-empty-state__desc">
          The page you are looking for may have been moved or does not exist.
        </p>
        <div className="sz-static-cta">
          <Button to="/" variant="primary">Back to Home</Button>
          <Button to="/products" variant="secondary">Browse Products</Button>
        </div>
      </div>
    </main>
  );
}
