import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import Button from "../components/common/Button";
import CatalogImage from "../components/common/CatalogImage";
import ConfirmDialog from "../components/common/ConfirmDialog";
import {
  AlertIcon,
  DashboardIcon,
  EditIcon,
  PackageIcon,
  PlusIcon,
  SettingsIcon,
  TagIcon,
  TrashIcon,
  UsersIcon,
} from "../components/common/Icons";
import Input from "../components/common/Input";
import Modal from "../components/common/Modal";
import { APP_CONFIG } from "../constants/config";
import { useStore } from "../context/StoreContext";
import { useToast } from "../context/ToastContext";
import { useSeo } from "../hooks/useSeo";
import { isBackendConfigured } from "../services/apiClient";
import { formatPrice } from "../utils/formatters";
import "./AdminDashboard.css";

const NAV_ITEMS = [
  { id: "overview", label: "Dashboard Overview", icon: DashboardIcon },
  { id: "products", label: "Product Management", icon: TagIcon },
  { id: "categories", label: "Categories", icon: PackageIcon },
  { id: "orders", label: "Orders", icon: PackageIcon },
  { id: "inventory", label: "Inventory", icon: TagIcon },
  { id: "customers", label: "Customers", icon: UsersIcon },
  { id: "settings", label: "Settings", icon: SettingsIcon },
];

export default function AdminDashboard() {
  const { products, orders } = useStore();
  const { showToast } = useToast();

  const [section, setSection] = useState("overview");
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("");

  // Local preview product list initialized from existing catalog without mutating live storefront
  const [previewProducts, setPreviewProducts] = useState(() => products);
  const [editingProduct, setEditingProduct] = useState(null);
  const [isAddOpen, setIsAddOpen] = useState(false);
  const [deletingProduct, setDeletingProduct] = useState(null);

  useSeo({
    title: "Admin Console (Frontend Preview)",
    description: "ShopZone Admin Dashboard interface prepared for future backend authorization and API integration.",
    canonicalPath: "/admin",
  });

  const catalogList = previewProducts.length ? previewProducts : products;
  const categories = useMemo(
    () => [...new Set(catalogList.map((p) => p.category))].sort(),
    [catalogList]
  );

  const filteredProducts = useMemo(() => {
    const q = search.trim().toLowerCase();
    return catalogList.filter((item) => {
      const matchQuery =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        (item.brand && item.brand.toLowerCase().includes(q));
      const matchCat = !categoryFilter || item.category === categoryFilter;
      return matchQuery && matchCat;
    });
  }, [catalogList, search, categoryFilter]);

  function handleSaveProduct(formState) {
    if (editingProduct) {
      setPreviewProducts((prev) =>
        (prev.length ? prev : products).map((item) =>
          item.id === editingProduct.id ? { ...item, ...formState, price: Number(formState.price) } : item
        )
      );
      setEditingProduct(null);
      showToast("Preview product updated (local sandbox only)", "success");
    } else {
      const nextId = Math.max(0, ...catalogList.map((p) => p.id)) + 1;
      setPreviewProducts((prev) => [
        {
          id: nextId,
          ...formState,
          price: Number(formState.price),
          image: catalogList[0]?.image || "",
        },
        ...(prev.length ? prev : products),
      ]);
      setIsAddOpen(false);
      showToast("Preview product added (local sandbox only)", "success");
    }
  }

  function handleDeleteProduct() {
    if (!deletingProduct) return;
    setPreviewProducts((prev) =>
      (prev.length ? prev : products).filter((item) => item.id !== deletingProduct.id)
    );
    showToast(`Removed "${deletingProduct.name}" from local preview`, "info");
    setDeletingProduct(null);
  }

  return (
    <div className="sz-admin">
      <aside className="sz-admin__sidebar" aria-label="Admin navigation">
        <div className="sz-admin__brand">
          <Link to="/" className="sz-logo">
            <span className="sz-logo__mark" aria-hidden="true">S</span>
            <span className="sz-logo__text">Shop<span>Zone</span></span>
          </Link>
          <span className="sz-admin__badge">Admin Preview</span>
        </div>

        <nav className="sz-admin__nav">
          {NAV_ITEMS.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              type="button"
              className={`sz-admin__nav-btn ${section === id ? "is-active" : ""}`}
              onClick={() => setSection(id)}
            >
              <Icon size={17} />
              <span>{label}</span>
            </button>
          ))}
        </nav>

        <div className="sz-admin__back">
          <Button to="/" variant="secondary" size="sm">
            Back to Storefront
          </Button>
        </div>
      </aside>

      <main className="sz-admin__main">
        <div className="sz-policy-banner" role="note">
          <AlertIcon size={18} />
          <span>
            Development Preview Mode: Privileged catalog mutations, customer records, and order updates require backend role-based authorization (Node.js/Express + MySQL). Changes here stay in local UI preview state.
          </span>
        </div>

        {section === "overview" && (
          <section className="sz-admin__section">
            <h1>Dashboard Overview</h1>
            <div className="sz-admin__stats">
              <div className="sz-admin__stat">
                <small>Catalog Products</small>
                <strong>{catalogList.length}</strong>
              </div>
              <div className="sz-admin__stat">
                <small>Categories</small>
                <strong>{categories.length}</strong>
              </div>
              <div className="sz-admin__stat">
                <small>Local Session Orders</small>
                <strong>{orders.length}</strong>
              </div>
              <div className="sz-admin__stat">
                <small>Backend API Status</small>
                <strong>{isBackendConfigured() ? "Configured" : "Not Connected"}</strong>
              </div>
            </div>

            <div className="sz-admin__card">
              <h2>Category Breakdown</h2>
              <div className="sz-admin__table-wrap">
                <table className="sz-admin__table">
                  <thead>
                    <tr>
                      <th>Category</th>
                      <th>Product Count</th>
                    </tr>
                  </thead>
                  <tbody>
                    {categories.map((cat) => (
                      <tr key={cat}>
                        <td><strong>{cat}</strong></td>
                        <td>{catalogList.filter((p) => p.category === cat).length}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </section>
        )}

        {section === "products" && (
          <section className="sz-admin__section">
            <div className="sz-admin__head">
              <h1>Product Management</h1>
              <Button variant="primary" size="sm" onClick={() => setIsAddOpen(true)}>
                <PlusIcon size={16} /> Add Product
              </Button>
            </div>

            <div className="sz-admin__toolbar">
              <input
                type="search"
                className="sz-input"
                placeholder="Filter by product name, category, or brand..."
                aria-label="Search admin products"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
              <select
                className="sz-select"
                aria-label="Filter by category"
                value={categoryFilter}
                onChange={(e) => setCategoryFilter(e.target.value)}
              >
                <option value="">All categories</option>
                {categories.map((cat) => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
            </div>

            <div className="sz-admin__card">
              <div className="sz-admin__table-wrap">
                <table className="sz-admin__table">
                  <thead>
                    <tr>
                      <th>Product</th>
                      <th>Category</th>
                      <th>Brand</th>
                      <th>Price</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredProducts.map((item) => (
                      <tr key={item.id}>
                        <td>
                          <div className="sz-admin__prod-cell">
                            <CatalogImage src={item.image} alt="" className="sz-admin__thumb" />
                            <span>{item.name}</span>
                          </div>
                        </td>
                        <td>{item.category}</td>
                        <td>{item.brand || "—"}</td>
                        <td>{formatPrice(item.price)}</td>
                        <td>
                          <div className="sz-admin__row-actions">
                            <button
                              type="button"
                              className="sz-cart-action-btn"
                              onClick={() => setEditingProduct(item)}
                            >
                              <EditIcon size={14} /> Edit
                            </button>
                            <button
                              type="button"
                              className="sz-cart-action-btn is-danger"
                              onClick={() => setDeletingProduct(item)}
                            >
                              <TrashIcon size={14} /> Delete
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </section>
        )}

        {section === "categories" && (
          <section className="sz-admin__section">
            <h1>Category Management</h1>
            <div className="sz-admin__card">
              <div className="sz-admin__table-wrap">
                <table className="sz-admin__table">
                  <thead>
                    <tr>
                      <th>Category Name</th>
                      <th>Products</th>
                      <th>Storefront Link</th>
                    </tr>
                  </thead>
                  <tbody>
                    {categories.map((cat) => (
                      <tr key={cat}>
                        <td><strong>{cat}</strong></td>
                        <td>{catalogList.filter((p) => p.category === cat).length}</td>
                        <td>
                          <Link to={`/products?category=${encodeURIComponent(cat)}`}>
                            View in catalog
                          </Link>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </section>
        )}

        {section === "orders" && (
          <section className="sz-admin__section">
            <h1>Order Management</h1>
            <div className="sz-admin__card">
              {orders.length === 0 ? (
                <p className="sz-account-empty-msg">
                  No local orders placed in this browser session yet. Live store-wide orders require backend API integration.
                </p>
              ) : (
                <div className="sz-admin__table-wrap">
                  <table className="sz-admin__table">
                    <thead>
                      <tr>
                        <th>Order ID</th>
                        <th>Date</th>
                        <th>Items</th>
                        <th>Payment</th>
                        <th>Status</th>
                        <th>Total</th>
                      </tr>
                    </thead>
                    <tbody>
                      {orders.map((order) => (
                        <tr key={order.id}>
                          <td><strong>#{order.id}</strong></td>
                          <td>{order.date}</td>
                          <td>{order.items.reduce((sum, i) => sum + i.quantity, 0)}</td>
                          <td>{order.payment}</td>
                          <td><span className="sz-order-status">{order.status}</span></td>
                          <td><strong>{formatPrice(order.total)}</strong></td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </section>
        )}

        {section === "inventory" && (
          <section className="sz-admin__section">
            <h1>Inventory Management</h1>
            <div className="sz-admin__card">
              <div className="sz-admin__table-wrap">
                <table className="sz-admin__table">
                  <thead>
                    <tr>
                      <th>ID</th>
                      <th>Product</th>
                      <th>Category</th>
                      <th>Stock Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {catalogList.map((item) => (
                      <tr key={item.id}>
                        <td>#{item.id}</td>
                        <td>{item.name}</td>
                        <td>{item.category}</td>
                        <td>
                          {Number.isFinite(item.stock)
                            ? `${item.stock} units`
                            : "Awaiting MySQL inventory sync"}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </section>
        )}

        {section === "customers" && (
          <section className="sz-admin__section">
            <h1>Customer Management</h1>
            <div className="sz-admin__card">
              <h2>Authorization Required</h2>
              <p className="sz-account-empty-msg">
                Customer lists and personally identifiable information are intentionally omitted in frontend-only mode. Connect an authenticated Express + MySQL admin API endpoint with role-based access control before viewing customer accounts.
              </p>
            </div>
          </section>
        )}

        {section === "settings" && (
          <section className="sz-admin__section">
            <h1>Store Settings</h1>
            <div className="sz-admin__card">
              <dl className="sz-admin__settings-dl">
                <div>
                  <dt>Store Name</dt>
                  <dd>{APP_CONFIG.brandName}</dd>
                </div>
                <div>
                  <dt>Currency</dt>
                  <dd>{APP_CONFIG.currencyCode} ({APP_CONFIG.currencySymbol})</dd>
                </div>
                <div>
                  <dt>API Base URL (VITE_API_BASE_URL)</dt>
                  <dd>{APP_CONFIG.apiBaseUrl || "Not configured (LocalStorage mode)"}</dd>
                </div>
                <div>
                  <dt>Enabled Payment Methods</dt>
                  <dd>Cash on Delivery</dd>
                </div>
              </dl>
            </div>
          </section>
        )}
      </main>

      {(isAddOpen || editingProduct) && (
        <ProductFormModal
          title={editingProduct ? `Edit ${editingProduct.name}` : "Add Preview Product"}
          initial={editingProduct}
          categories={categories}
          onClose={() => {
            setIsAddOpen(false);
            setEditingProduct(null);
          }}
          onSave={handleSaveProduct}
        />
      )}

      {deletingProduct && (
        <ConfirmDialog
          title="Delete preview product?"
          message={`Remove "${deletingProduct.name}" from the local admin preview table?`}
          confirmLabel="Delete"
          onConfirm={handleDeleteProduct}
          onCancel={() => setDeletingProduct(null)}
        />
      )}
    </div>
  );
}

function ProductFormModal({ title, initial, categories, onClose, onSave }) {
  const [form, setForm] = useState({
    name: initial?.name || "",
    category: initial?.category || categories[0] || "Electronics",
    brand: initial?.brand || "",
    price: initial?.price ? String(initial.price) : "",
    description: initial?.description || "",
  });
  const [error, setError] = useState("");

  function submit(e) {
    e.preventDefault();
    const numericPrice = Number(form.price);
    if (!form.name.trim() || !form.category.trim() || !Number.isFinite(numericPrice) || numericPrice <= 0) {
      setError("Enter a product name, category, and positive price.");
      return;
    }
    onSave({
      name: form.name.trim(),
      category: form.category.trim(),
      brand: form.brand.trim() || undefined,
      price: numericPrice,
      description: form.description.trim(),
    });
  }

  return (
    <Modal title={title} onClose={onClose} size="md">
      <form onSubmit={submit} className="sz-account-form">
        {error && <p className="sz-alert-error" role="alert">{error}</p>}
        <Input
          label="Product Name"
          required
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
        />
        <Input
          label="Category"
          required
          value={form.category}
          onChange={(e) => setForm({ ...form, category: e.target.value })}
        />
        <Input
          label="Brand (optional)"
          value={form.brand}
          onChange={(e) => setForm({ ...form, brand: e.target.value })}
        />
        <Input
          label="Price (₹)"
          type="number"
          min="1"
          required
          value={form.price}
          onChange={(e) => setForm({ ...form, price: e.target.value })}
        />
        <div className="sz-field">
          <label htmlFor="admin-prod-desc" className="sz-field__label">Description</label>
          <textarea
            id="admin-prod-desc"
            className="sz-textarea"
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
          />
        </div>
        <div className="sz-confirm__actions">
          <Button variant="secondary" onClick={onClose}>Cancel</Button>
          <Button type="submit" variant="primary">Save Preview</Button>
        </div>
      </form>
    </Modal>
  );
}
