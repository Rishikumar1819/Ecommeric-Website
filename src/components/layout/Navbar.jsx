import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation, useSearchParams } from "react-router-dom";
import { PRIMARY_CATEGORIES } from "../../constants/navigation";
import { useAuth } from "../../context/AuthContext";
import { useStore } from "../../context/StoreContext";
import { catalogLink } from "../../utils/formatters";
import {
  CartIcon,
  ChevronDownIcon,
  CloseIcon,
  DashboardIcon,
  HeartIcon,
  LogOutIcon,
  MenuIcon,
  PackageIcon,
  UserIcon,
} from "../common/Icons";
import SearchBar from "../common/SearchBar";
import "./Navbar.css";

export default function Navbar() {
  const { cartCount, wishlistCount } = useStore();
  const { user, logout } = useAuth();
  const [params] = useSearchParams();
  const location = useLocation();
  const activeCategory = location.pathname === "/products" ? params.get("category") || "" : "";

  const [prevRouteKey, setPrevRouteKey] = useState(`${location.pathname}${location.search}`);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);
  const accountRef = useRef(null);
  const menuBtnRef = useRef(null);

  const routeKey = `${location.pathname}${location.search}`;
  if (prevRouteKey !== routeKey) {
    setPrevRouteKey(routeKey);
    setMobileMenuOpen(false);
    setAccountOpen(false);
  }

  useEffect(() => {
    function handleOutside(event) {
      if (accountRef.current && !accountRef.current.contains(event.target)) {
        setAccountOpen(false);
      }
    }
    document.addEventListener("mousedown", handleOutside);
    return () => document.removeEventListener("mousedown", handleOutside);
  }, []);

  return (
    <header className="sz-header">
      <div className="sz-announcement" role="region" aria-label="Store highlights">
        <div className="container sz-announcement__inner">
          <p>Free standard shipping on catalog orders · Cash on Delivery available at checkout</p>
          <div className="sz-announcement__links">
            <Link to="/help">Help Center</Link>
            <Link to="/orders">Track Orders</Link>
          </div>
        </div>
      </div>

      <div className="sz-navbar">
        <div className="container sz-navbar__row">
          <div className="sz-navbar__brand-group">
            <button
              ref={menuBtnRef}
              type="button"
              className="sz-mobile-toggle"
              aria-expanded={mobileMenuOpen}
              aria-controls="sz-mobile-drawer"
              aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
              onClick={() => setMobileMenuOpen((open) => !open)}
            >
              {mobileMenuOpen ? <CloseIcon size={20} /> : <MenuIcon size={20} />}
            </button>

            <Link to="/" className="sz-logo">
              <span className="sz-logo__mark" aria-hidden="true">S</span>
              <span className="sz-logo__text">
                Shop<span>Zone</span>
              </span>
            </Link>
          </div>

          <div className="sz-navbar__search-desktop">
            <SearchBar />
          </div>

          <nav className="sz-navbar__actions" aria-label="User utilities">
            <NavLink
              to="/orders"
              className={({ isActive }) => `sz-nav-pill sz-nav-pill--desktop ${isActive ? "is-active" : ""}`}
            >
              <PackageIcon size={18} />
              <span>Orders</span>
            </NavLink>

            <NavLink
              to="/wishlist"
              className={({ isActive }) => `sz-nav-pill ${isActive ? "is-active" : ""}`}
              aria-label={`Wishlist, ${wishlistCount} saved items`}
            >
              <HeartIcon size={18} />
              <span className="sz-nav-pill__label">Wishlist</span>
              <span className="sz-badge-count">{wishlistCount}</span>
            </NavLink>

            <NavLink
              to="/cart"
              className={({ isActive }) => `sz-nav-pill ${isActive ? "is-active" : ""}`}
              aria-label={`Shopping cart, ${cartCount} items`}
            >
              <CartIcon size={18} />
              <span className="sz-nav-pill__label">Cart</span>
              <span className="sz-badge-count sz-badge-count--brand">{cartCount}</span>
            </NavLink>

            {user ? (
              <div
                ref={accountRef}
                className="sz-account-menu"
                onKeyDown={(e) => {
                  if (e.key === "Escape") setAccountOpen(false);
                }}
              >
                <button
                  type="button"
                  className="sz-account-trigger"
                  aria-expanded={accountOpen}
                  aria-haspopup="menu"
                  onClick={() => setAccountOpen((open) => !open)}
                >
                  <UserIcon size={18} />
                  <span className="sz-account-trigger__name">{user.name}</span>
                  <ChevronDownIcon size={15} />
                </button>

                {accountOpen && (
                  <div className="sz-account-dropdown" role="menu">
                    <div className="sz-account-dropdown__head">
                      <strong>{user.name}</strong>
                      <small>{user.email}</small>
                    </div>
                    <Link to="/profile" role="menuitem" onClick={() => setAccountOpen(false)}>
                      <UserIcon size={16} /> My Account
                    </Link>
                    <Link to="/orders" role="menuitem" onClick={() => setAccountOpen(false)}>
                      <PackageIcon size={16} /> My Orders
                    </Link>
                    <Link to="/wishlist" role="menuitem" onClick={() => setAccountOpen(false)}>
                      <HeartIcon size={16} /> Wishlist ({wishlistCount})
                    </Link>
                    <Link to="/admin" role="menuitem" onClick={() => setAccountOpen(false)}>
                      <DashboardIcon size={16} /> Admin Console
                    </Link>
                    <button
                      type="button"
                      role="menuitem"
                      className="sz-account-dropdown__logout"
                      onClick={() => {
                        logout();
                        setAccountOpen(false);
                      }}
                    >
                      <LogOutIcon size={16} /> Sign out
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <div className="sz-auth-actions">
                <NavLink to="/login" className="sz-auth-link">
                  Login
                </NavLink>
                <NavLink to="/signup" className="sz-btn sz-btn--primary sz-btn--sm">
                  Sign up
                </NavLink>
              </div>
            )}
          </nav>
        </div>

        <div className="container sz-navbar__search-mobile">
          <SearchBar />
        </div>
      </div>

      <nav className="sz-catbar" aria-label="Product categories">
        <div className="container sz-catbar__inner">
          <NavLink
            to="/products"
            end
            className={`sz-catbar__link ${location.pathname === "/products" && !activeCategory ? "is-active" : ""}`}
          >
            All Products
          </NavLink>
          {PRIMARY_CATEGORIES.map((category) => (
            <Link
              key={category}
              to={catalogLink({ category })}
              className={`sz-catbar__link ${activeCategory === category ? "is-active" : ""}`}
            >
              {category}
            </Link>
          ))}
        </div>
      </nav>

      {mobileMenuOpen && (
        <div
          id="sz-mobile-drawer"
          className="sz-mobile-drawer"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
          onKeyDown={(e) => {
            if (e.key === "Escape") {
              setMobileMenuOpen(false);
              menuBtnRef.current?.focus();
            }
          }}
        >
          <div className="sz-mobile-drawer__panel">
            <div className="sz-mobile-drawer__head">
              <strong>Menu</strong>
              <button
                type="button"
                className="sz-icon-btn"
                aria-label="Close navigation menu"
                onClick={() => setMobileMenuOpen(false)}
              >
                <CloseIcon size={18} />
              </button>
            </div>

            <div className="sz-mobile-drawer__section">
              <p className="sz-mobile-drawer__label">Shop by Category</p>
              <Link to="/products" onClick={() => setMobileMenuOpen(false)}>All Products</Link>
              {PRIMARY_CATEGORIES.map((category) => (
                <Link
                  key={category}
                  to={catalogLink({ category })}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {category}
                </Link>
              ))}
            </div>

            <div className="sz-mobile-drawer__section">
              <p className="sz-mobile-drawer__label">Account & Orders</p>
              <Link to="/orders" onClick={() => setMobileMenuOpen(false)}>My Orders</Link>
              <Link to="/wishlist" onClick={() => setMobileMenuOpen(false)}>Wishlist ({wishlistCount})</Link>
              <Link to="/cart" onClick={() => setMobileMenuOpen(false)}>Shopping Cart ({cartCount})</Link>
              {user ? (
                <>
                  <Link to="/profile" onClick={() => setMobileMenuOpen(false)}>My Account ({user.name})</Link>
                  <Link to="/admin" onClick={() => setMobileMenuOpen(false)}>Admin Console</Link>
                  <button
                    type="button"
                    className="sz-mobile-drawer__btn"
                    onClick={() => {
                      logout();
                      setMobileMenuOpen(false);
                    }}
                  >
                    Sign out
                  </button>
                </>
              ) : (
                <div className="sz-mobile-drawer__auth">
                  <Link to="/login" className="sz-btn sz-btn--secondary" onClick={() => setMobileMenuOpen(false)}>
                    Login
                  </Link>
                  <Link to="/signup" className="sz-btn sz-btn--primary" onClick={() => setMobileMenuOpen(false)}>
                    Sign up
                  </Link>
                </div>
              )}
            </div>

            <div className="sz-mobile-drawer__section">
              <p className="sz-mobile-drawer__label">Support</p>
              <Link to="/help" onClick={() => setMobileMenuOpen(false)}>Help Center</Link>
              <Link to="/faq" onClick={() => setMobileMenuOpen(false)}>FAQs</Link>
              <Link to="/contact" onClick={() => setMobileMenuOpen(false)}>Contact Us</Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
