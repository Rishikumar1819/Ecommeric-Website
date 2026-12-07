import { useEffect, useMemo, useRef, useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { useStore } from "../../context/StoreContext";
import { useDebounce } from "../../hooks/useDebounce";
import { formatPrice } from "../../utils/formatters";
import CatalogImage from "./CatalogImage";
import { CloseIcon, SearchIcon } from "./Icons";

export default function SearchBar({ onNavigate, className = "" }) {
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const { products } = useStore();
  const urlQuery = params.get("q") ?? "";
  const [prevUrlQuery, setPrevUrlQuery] = useState(urlQuery);
  const [query, setQuery] = useState(urlQuery);
  const [open, setOpen] = useState(false);
  const debounced = useDebounce(query, 150);
  const containerRef = useRef(null);

  if (prevUrlQuery !== urlQuery) {
    setPrevUrlQuery(urlQuery);
    setQuery(urlQuery);
  }

  useEffect(() => {
    function handleOutside(event) {
      if (containerRef.current && !containerRef.current.contains(event.target)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handleOutside);
    return () => document.removeEventListener("mousedown", handleOutside);
  }, []);

  const suggestions = useMemo(() => {
    const term = debounced.trim().toLowerCase();
    if (!term) return [];
    return products
      .filter(
        (item) =>
          item.name.toLowerCase().includes(term) ||
          item.category.toLowerCase().includes(term) ||
          (item.brand && item.brand.toLowerCase().includes(term))
      )
      .slice(0, 6);
  }, [debounced, products]);

  function handleSubmit(event) {
    event.preventDefault();
    const cleaned = query.trim();
    setOpen(false);
    onNavigate?.();
    navigate(cleaned ? `/products?${new URLSearchParams({ q: cleaned })}` : "/products");
  }

  return (
    <div ref={containerRef} className={`sz-search ${className}`.trim()}>
      <form role="search" onSubmit={handleSubmit} className="sz-search__form">
        <SearchIcon size={17} className="sz-search__icon" />
        <input
          type="search"
          name="q"
          value={query}
          aria-label="Search products, brands, and categories"
          placeholder="Search electronics, fashion, accessories..."
          autoComplete="off"
          onFocus={() => setOpen(true)}
          onChange={(e) => {
            setQuery(e.target.value);
            setOpen(true);
          }}
          onKeyDown={(e) => {
            if (e.key === "Escape") setOpen(false);
          }}
        />
        {query && (
          <button
            type="button"
            className="sz-search__clear"
            aria-label="Clear search text"
            onClick={() => {
              setQuery("");
              setOpen(false);
            }}
          >
            <CloseIcon size={15} />
          </button>
        )}
        <button type="submit" className="sz-search__submit">
          Search
        </button>
      </form>

      {open && query.trim().length > 0 && (
        <div className="sz-search__dropdown" role="region" aria-label="Search suggestions">
          {suggestions.length > 0 ? (
            <ul className="sz-search__list">
              {suggestions.map((item) => (
                <li key={item.id}>
                  <Link
                    to={`/product/${item.id}`}
                    className="sz-search__item"
                    onClick={() => {
                      setOpen(false);
                      onNavigate?.();
                    }}
                  >
                    <CatalogImage src={item.image} alt="" className="sz-search__thumb" />
                    <span className="sz-search__meta">
                      <strong>{item.name}</strong>
                      <small>{item.category}</small>
                    </span>
                    <span className="sz-search__price">{formatPrice(item.price)}</span>
                  </Link>
                </li>
              ))}
              <li className="sz-search__footer">
                <button
                  type="button"
                  onClick={handleSubmit}
                  className="sz-search__view-all"
                >
                  View all results for "{query.trim()}"
                </button>
              </li>
            </ul>
          ) : (
            <div className="sz-search__empty">
              No matching products for "{query.trim()}"
            </div>
          )}
        </div>
      )}
    </div>
  );
}
