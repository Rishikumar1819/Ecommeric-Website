import { useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import Breadcrumb from "../components/common/Breadcrumb";
import Button from "../components/common/Button";
import EmptyState from "../components/common/EmptyState";
import ErrorState from "../components/common/ErrorState";
import { CloseIcon, FilterIcon, GridIcon, ListIcon, SearchIcon } from "../components/common/Icons";
import { ProductCardSkeleton } from "../components/common/Skeleton";
import ProductGrid from "../components/products/ProductGrid";
import { APP_CONFIG } from "../constants/config";
import { useStore } from "../context/StoreContext";
import { useSeo } from "../hooks/useSeo";
import { formatPrice } from "../utils/formatters";
import "./ProductsPage.css";

export default function Products() {
  const { products, productsLoading, productsError, reloadProducts } = useStore();
  const [params, setParams] = useSearchParams();
  const [viewMode, setViewMode] = useState("grid");
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const [visibleCount, setVisibleCount] = useState(APP_CONFIG.productsPerPage);

  const q = params.get("q") || "";
  const category = params.get("category") || "";
  const brand = params.get("brand") || "";
  const sort = params.get("sort") || "";
  const min = params.get("min") || "";
  const max = params.get("max") || "";
  const inStockOnly = params.get("inStock") === "1";

  useSeo({
    title: category ? `${category} Products` : q ? `Search: ${q}` : "All Products",
    description: "Browse ShopZone products with category, brand, price range, and sorting filters.",
    canonicalPath: "/products",
  });

  const categories = useMemo(
    () => [...new Set(products.map((p) => p.category))].sort(),
    [products]
  );

  const brands = useMemo(
    () => [...new Set(products.map((p) => p.brand).filter(Boolean))].sort(),
    [products]
  );

  const hasInventoryData = useMemo(
    () => products.some((p) => Number.isFinite(p.stock) || Boolean(p.availability)),
    [products]
  );

  const hasDates = useMemo(
    () => products.some((p) => Boolean(p.createdAt)),
    [products]
  );

  const invalidRange = min !== "" && max !== "" && Number(min) > Number(max);

  function updateParam(key, value) {
    const next = new URLSearchParams(params);
    if (value) next.set(key, value);
    else next.delete(key);
    setParams(next, { replace: true });
    setVisibleCount(APP_CONFIG.productsPerPage);
  }

  function clearAllFilters() {
    setParams({}, { replace: true });
    setVisibleCount(APP_CONFIG.productsPerPage);
  }

  const filtered = useMemo(() => {
    const term = q.trim().toLowerCase();
    const list = products.filter((item) => {
      const matchesQuery =
        !term ||
        item.name.toLowerCase().includes(term) ||
        item.category.toLowerCase().includes(term) ||
        (item.brand && item.brand.toLowerCase().includes(term));
      const matchesCategory = !category || item.category === category;
      const matchesBrand = !brand || item.brand === brand;
      const matchesMin = min === "" || item.price >= Number(min);
      const matchesMax = max === "" || item.price <= Number(max);
      const matchesStock = !inStockOnly || (item.stock === undefined || item.stock > 0);
      return matchesQuery && matchesCategory && matchesBrand && matchesMin && matchesMax && matchesStock;
    });

    if (sort === "low") list.sort((a, b) => a.price - b.price);
    else if (sort === "high") list.sort((a, b) => b.price - a.price);
    else if (sort === "name") list.sort((a, b) => a.name.localeCompare(b.name));
    else if (sort === "newest" && hasDates) {
      list.sort((a, b) => new Date(b.createdAt || 0) - new Date(a.createdAt || 0));
    }

    return list;
  }, [products, q, category, brand, min, max, inStockOnly, sort, hasDates]);

  const displayedItems = filtered.slice(0, visibleCount);
  const hasMore = visibleCount < filtered.length;

  const activeChips = [];
  if (q) activeChips.push({ key: "q", label: `Search: "${q}"` });
  if (category) activeChips.push({ key: "category", label: `Category: ${category}` });
  if (brand) activeChips.push({ key: "brand", label: `Brand: ${brand}` });
  if (min !== "") activeChips.push({ key: "min", label: `Min: ${formatPrice(min)}` });
  if (max !== "") activeChips.push({ key: "max", label: `Max: ${formatPrice(max)}` });
  if (inStockOnly) activeChips.push({ key: "inStock", label: "In stock only" });

  const filterFormContent = (
    <div className="sz-filters-panel">
      <div className="sz-filters-panel__head">
        <h2>Filters</h2>
        {activeChips.length > 0 && (
          <button type="button" className="sz-link-btn" onClick={clearAllFilters}>
            Clear all
          </button>
        )}
      </div>

      <div className="sz-filter-group">
        <label htmlFor="catalog-search" className="sz-filter-label">Search</label>
        <input
          id="catalog-search"
          type="search"
          className="sz-input"
          placeholder="Name, category, brand..."
          value={q}
          onChange={(e) => updateParam("q", e.target.value)}
        />
      </div>

      <div className="sz-filter-group">
        <span className="sz-filter-label">Category</span>
        <div className="sz-filter-radio-list">
          <button
            type="button"
            className={`sz-filter-pill ${category === "" ? "is-selected" : ""}`}
            onClick={() => updateParam("category", "")}
          >
            All categories ({products.length})
          </button>
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              className={`sz-filter-pill ${category === cat ? "is-selected" : ""}`}
              onClick={() => updateParam("category", cat)}
            >
              {cat} ({products.filter((p) => p.category === cat).length})
            </button>
          ))}
        </div>
      </div>

      {brands.length > 0 && (
        <div className="sz-filter-group">
          <label htmlFor="filter-brand" className="sz-filter-label">Brand</label>
          <select
            id="filter-brand"
            className="sz-select"
            value={brand}
            onChange={(e) => updateParam("brand", e.target.value)}
          >
            <option value="">All brands</option>
            {brands.map((b) => (
              <option key={b} value={b}>{b}</option>
            ))}
          </select>
        </div>
      )}

      <div className="sz-filter-group">
        <span className="sz-filter-label">Price Range (₹)</span>
        <div className="sz-price-inputs">
          <input
            type="number"
            min="0"
            aria-label="Minimum price"
            placeholder="Min"
            className="sz-input"
            value={min}
            onChange={(e) => updateParam("min", e.target.value)}
          />
          <span aria-hidden="true">—</span>
          <input
            type="number"
            min="0"
            aria-label="Maximum price"
            placeholder="Max"
            className="sz-input"
            aria-invalid={invalidRange}
            value={max}
            onChange={(e) => updateParam("max", e.target.value)}
          />
        </div>
        {invalidRange && (
          <p className="sz-field__error" role="alert">
            Max price must be at least min price.
          </p>
        )}
      </div>

      {hasInventoryData && (
        <div className="sz-filter-group">
          <label className="sz-checkbox-row">
            <input
              type="checkbox"
              checked={inStockOnly}
              onChange={(e) => updateParam("inStock", e.target.checked ? "1" : "")}
            />
            <span>In stock only</span>
          </label>
        </div>
      )}
    </div>
  );

  return (
    <main className="page-shell">
      <Breadcrumb
        items={[
          { label: "Home", to: "/" },
          { label: category || "All Products" },
        ]}
      />

      <header className="sz-catalog-header">
        <div>
          <h1>{category || "Shop All Products"}</h1>
          <p>Explore electronics, mobiles, fashion, accessories, beauty, and home living.</p>
        </div>
      </header>

      <div className="sz-catalog-layout">
        <aside className="sz-catalog-sidebar" aria-label="Product filters">
          {filterFormContent}
        </aside>

        <section className="sz-catalog-main" aria-label="Product catalog">
          <div className="sz-catalog-bar">
            <div className="sz-catalog-bar__left">
              <Button
                variant="secondary"
                size="sm"
                className="sz-mobile-filter-btn"
                onClick={() => setMobileFiltersOpen(true)}
              >
                <FilterIcon size={16} /> Filters {activeChips.length > 0 ? `(${activeChips.length})` : ""}
              </Button>
              <p className="sz-catalog-count" role="status">
                Showing {displayedItems.length} of {filtered.length} {filtered.length === 1 ? "product" : "products"}
              </p>
            </div>

            <div className="sz-catalog-bar__right">
              <label className="sz-sort-wrap">
                <span className="sr-only">Sort products</span>
                <select
                  className="sz-select sz-sort-select"
                  value={sort}
                  aria-label="Sort products"
                  onChange={(e) => updateParam("sort", e.target.value)}
                >
                  <option value="">Sort: Featured</option>
                  <option value="low">Price: Low to High</option>
                  <option value="high">Price: High to Low</option>
                  <option value="name">Name: A to Z</option>
                  {hasDates && <option value="newest">Newest first</option>}
                </select>
              </label>

              <div className="sz-view-toggle" role="group" aria-label="Layout view">
                <button
                  type="button"
                  aria-label="Grid view"
                  aria-pressed={viewMode === "grid"}
                  onClick={() => setViewMode("grid")}
                >
                  <GridIcon size={17} />
                </button>
                <button
                  type="button"
                  aria-label="List view"
                  aria-pressed={viewMode === "list"}
                  onClick={() => setViewMode("list")}
                >
                  <ListIcon size={17} />
                </button>
              </div>
            </div>
          </div>

          {activeChips.length > 0 && (
            <div className="sz-active-chips" aria-label="Active filters">
              {activeChips.map((chip) => (
                <button
                  key={chip.key}
                  type="button"
                  className="sz-chip"
                  onClick={() => updateParam(chip.key, "")}
                >
                  <span>{chip.label}</span>
                  <CloseIcon size={13} />
                </button>
              ))}
              <button type="button" className="sz-link-btn" onClick={clearAllFilters}>
                Clear all filters
              </button>
            </div>
          )}

          {productsError ? (
            <ErrorState
              title="Unable to load products"
              message={productsError}
              onRetry={reloadProducts}
            />
          ) : productsLoading ? (
            <div className="sz-products-grid">
              {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
                <ProductCardSkeleton key={n} />
              ))}
            </div>
          ) : filtered.length === 0 ? (
            <EmptyState
              icon={<SearchIcon size={24} />}
              title="No matching products found"
              description="Try adjusting your search query, price range, or category selection."
              actionLabel="Reset all filters"
              onAction={clearAllFilters}
            />
          ) : (
            <>
              <ProductGrid items={displayedItems} viewMode={viewMode} />

              {hasMore && (
                <div className="sz-load-more">
                  <Button
                    variant="secondary"
                    size="lg"
                    onClick={() => setVisibleCount((c) => c + APP_CONFIG.productsPerPage)}
                  >
                    Load more products ({filtered.length - displayedItems.length} remaining)
                  </Button>
                </div>
              )}
            </>
          )}
        </section>
      </div>

      {mobileFiltersOpen && (
        <div
          className="sz-filter-drawer"
          role="dialog"
          aria-modal="true"
          aria-label="Filter products"
        >
          <div className="sz-filter-drawer__panel">
            <div className="sz-filter-drawer__head">
              <strong>Filter Products</strong>
              <button
                type="button"
                className="sz-icon-btn"
                aria-label="Close filters"
                onClick={() => setMobileFiltersOpen(false)}
              >
                <CloseIcon size={18} />
              </button>
            </div>
            {filterFormContent}
            <Button variant="primary" onClick={() => setMobileFiltersOpen(false)}>
              Show {filtered.length} results
            </Button>
          </div>
        </div>
      )}
    </main>
  );
}
