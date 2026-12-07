import { useState } from "react";
import { Link } from "react-router-dom";
import Breadcrumb from "../components/common/Breadcrumb";
import Button from "../components/common/Button";
import {
  CartIcon,
  EditIcon,
  HeartIcon,
  LogOutIcon,
  MapPinIcon,
  PackageIcon,
  PlusIcon,
  SettingsIcon,
  TrashIcon,
  UserIcon,
} from "../components/common/Icons";
import Input from "../components/common/Input";
import { useAuth } from "../context/AuthContext";
import { useStore } from "../context/StoreContext";
import { useSeo } from "../hooks/useSeo";
import { getInitials } from "../utils/formatters";
import { isValidEmail, isValidPhone, isValidPincode } from "../utils/validators";
import "./Profile.css";

const TABS = [
  { id: "overview", label: "Overview", icon: UserIcon },
  { id: "profile", label: "Personal Info", icon: EditIcon },
  { id: "addresses", label: "Saved Addresses", icon: MapPinIcon },
  { id: "settings", label: "Account Settings", icon: SettingsIcon },
];

export default function Profile() {
  const { user, addresses, updateProfile, saveAddress, removeAddress, setDefaultAddress, logout } = useAuth();
  const { orders, wishlistCount, cartCount } = useStore();
  const [activeTab, setActiveTab] = useState("overview");

  const [profileForm, setProfileForm] = useState({
    name: user?.name || "",
    email: user?.email || "",
    phone: user?.phone || "",
  });
  const [profileError, setProfileError] = useState("");

  const [addrForm, setAddrForm] = useState({
    label: "Home",
    street: "",
    city: "",
    state: "",
    pincode: "",
  });
  const [addrError, setAddrError] = useState("");
  const [showAddrForm, setShowAddrForm] = useState(false);

  useSeo({
    title: "My Account",
    description: "Manage your ShopZone profile, saved delivery addresses, orders, and preferences.",
    canonicalPath: "/profile",
  });

  async function handleProfileSave(event) {
    event.preventDefault();
    if (!profileForm.name.trim() || !isValidEmail(profileForm.email)) {
      setProfileError("Enter a valid name and email address.");
      return;
    }
    if (profileForm.phone && !isValidPhone(profileForm.phone)) {
      setProfileError("Mobile number must be 10 digits.");
      return;
    }
    setProfileError("");
    await updateProfile({
      name: profileForm.name.trim(),
      email: profileForm.email.trim(),
      phone: profileForm.phone.trim(),
    });
  }

  function handleAddressAdd(event) {
    event.preventDefault();
    if (!addrForm.street.trim() || !addrForm.city.trim() || !addrForm.state.trim() || !isValidPincode(addrForm.pincode)) {
      setAddrError("Complete all address fields with a 6-digit PIN code.");
      return;
    }
    setAddrError("");
    saveAddress(addrForm);
    setAddrForm({ label: "Home", street: "", city: "", state: "", pincode: "" });
    setShowAddrForm(false);
  }

  return (
    <main className="page-shell">
      <Breadcrumb items={[{ label: "Home", to: "/" }, { label: "My Account" }]} />

      <header className="sz-account-hero">
        <div className="sz-account-avatar" aria-hidden="true">
          {getInitials(user?.name)}
        </div>
        <div>
          <p className="sz-account-hero__eyebrow">Customer Dashboard</p>
          <h1>{user?.name}</h1>
          <p className="sz-account-hero__email">{user?.email}</p>
        </div>
      </header>

      <div className="sz-account-layout">
        <aside className="sz-account-sidebar" aria-label="Account navigation">
          <nav className="sz-account-nav">
            {TABS.map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                type="button"
                className={`sz-account-nav__item ${activeTab === id ? "is-active" : ""}`}
                onClick={() => setActiveTab(id)}
              >
                <Icon size={18} />
                <span>{label}</span>
              </button>
            ))}

            <Link to="/orders" className="sz-account-nav__item">
              <PackageIcon size={18} />
              <span>My Orders ({orders.length})</span>
            </Link>
            <Link to="/wishlist" className="sz-account-nav__item">
              <HeartIcon size={18} />
              <span>Wishlist ({wishlistCount})</span>
            </Link>
            <Link to="/cart" className="sz-account-nav__item">
              <CartIcon size={18} />
              <span>Cart ({cartCount})</span>
            </Link>

            <button
              type="button"
              className="sz-account-nav__item is-logout"
              onClick={logout}
            >
              <LogOutIcon size={18} />
              <span>Sign out</span>
            </button>
          </nav>
        </aside>

        <section className="sz-account-content">
          {activeTab === "overview" && (
            <div className="sz-account-panel">
              <h2>Account Overview</h2>
              <div className="sz-account-stats">
                <Link to="/orders" className="sz-stat-card">
                  <strong>{orders.length}</strong>
                  <span>Placed Orders</span>
                </Link>
                <Link to="/wishlist" className="sz-stat-card">
                  <strong>{wishlistCount}</strong>
                  <span>Wishlist Items</span>
                </Link>
                <Link to="/cart" className="sz-stat-card">
                  <strong>{cartCount}</strong>
                  <span>Cart Items</span>
                </Link>
                <button
                  type="button"
                  className="sz-stat-card"
                  onClick={() => setActiveTab("addresses")}
                >
                  <strong>{addresses.length}</strong>
                  <span>Saved Addresses</span>
                </button>
              </div>

              <div className="sz-account-details-box">
                <h3>Personal Details</h3>
                <dl>
                  <div>
                    <dt>Full Name</dt>
                    <dd>{user?.name}</dd>
                  </div>
                  <div>
                    <dt>Email</dt>
                    <dd>{user?.email}</dd>
                  </div>
                  <div>
                    <dt>Mobile</dt>
                    <dd>{user?.phone || "Not provided"}</dd>
                  </div>
                </dl>
                <Button variant="secondary" size="sm" onClick={() => setActiveTab("profile")}>
                  <EditIcon size={15} /> Edit Profile
                </Button>
              </div>
            </div>
          )}

          {activeTab === "profile" && (
            <div className="sz-account-panel">
              <h2>Edit Personal Information</h2>
              {profileError && <p className="sz-alert-error" role="alert">{profileError}</p>}
              <form onSubmit={handleProfileSave} className="sz-account-form">
                <Input
                  label="Full Name"
                  required
                  value={profileForm.name}
                  onChange={(e) => setProfileForm({ ...profileForm, name: e.target.value })}
                />
                <Input
                  label="Email Address"
                  type="email"
                  required
                  value={profileForm.email}
                  onChange={(e) => setProfileForm({ ...profileForm, email: e.target.value })}
                />
                <Input
                  label="Mobile Number"
                  type="tel"
                  inputMode="numeric"
                  maxLength={10}
                  placeholder="10-digit mobile number"
                  value={profileForm.phone}
                  onChange={(e) =>
                    setProfileForm({ ...profileForm, phone: e.target.value.replace(/\D/g, "") })
                  }
                />
                <div>
                  <Button type="submit" variant="primary">Save Changes</Button>
                </div>
              </form>
            </div>
          )}

          {activeTab === "addresses" && (
            <div className="sz-account-panel">
              <div className="sz-account-panel__head">
                <h2>Saved Delivery Addresses</h2>
                <Button
                  variant="secondary"
                  size="sm"
                  onClick={() => setShowAddrForm((v) => !v)}
                >
                  <PlusIcon size={15} /> {showAddrForm ? "Cancel" : "Add Address"}
                </Button>
              </div>

              {showAddrForm && (
                <form onSubmit={handleAddressAdd} className="sz-addr-form">
                  {addrError && <p className="sz-alert-error" role="alert">{addrError}</p>}
                  <div className="sz-checkout-fields sz-checkout-fields--two">
                    <Input
                      label="Address Label"
                      placeholder="Home, Office..."
                      value={addrForm.label}
                      onChange={(e) => setAddrForm({ ...addrForm, label: e.target.value })}
                    />
                    <Input
                      label="PIN Code"
                      inputMode="numeric"
                      maxLength={6}
                      required
                      value={addrForm.pincode}
                      onChange={(e) =>
                        setAddrForm({ ...addrForm, pincode: e.target.value.replace(/\D/g, "") })
                      }
                    />
                    <Input
                      label="Street Address"
                      required
                      className="sz-span-full"
                      value={addrForm.street}
                      onChange={(e) => setAddrForm({ ...addrForm, street: e.target.value })}
                    />
                    <Input
                      label="City"
                      required
                      value={addrForm.city}
                      onChange={(e) => setAddrForm({ ...addrForm, city: e.target.value })}
                    />
                    <Input
                      label="State"
                      required
                      value={addrForm.state}
                      onChange={(e) => setAddrForm({ ...addrForm, state: e.target.value })}
                    />
                  </div>
                  <Button type="submit" variant="primary" size="sm">Save Address</Button>
                </form>
              )}

              {addresses.length === 0 ? (
                <p className="sz-account-empty-msg">
                  No saved addresses yet. Add one here for faster checkout.
                </p>
              ) : (
                <div className="sz-addr-grid">
                  {addresses.map((addr) => (
                    <article key={addr.id} className="sz-addr-card">
                      <div className="sz-addr-card__head">
                        <strong>{addr.label || "Address"}</strong>
                        {addr.isDefault && <span className="sz-pill-brand">Default</span>}
                      </div>
                      <p>
                        {addr.street}<br />
                        {addr.city}, {addr.state} {addr.pincode}
                      </p>
                      <div className="sz-addr-card__actions">
                        {!addr.isDefault && (
                          <button
                            type="button"
                            className="sz-link-btn"
                            onClick={() => setDefaultAddress(addr.id)}
                          >
                            Set as default
                          </button>
                        )}
                        <button
                          type="button"
                          className="sz-cart-action-btn is-danger"
                          onClick={() => removeAddress(addr.id)}
                        >
                          <TrashIcon size={14} /> Remove
                        </button>
                      </div>
                    </article>
                  ))}
                </div>
              )}
            </div>
          )}

          {activeTab === "settings" && (
            <div className="sz-account-panel">
              <h2>Account Settings</h2>
              <div className="sz-settings-list">
                <div className="sz-setting-row">
                  <div>
                    <strong>Session Mode</strong>
                    <p>
                      Currently running in frontend session mode ({user?.mode === "api" ? "Connected to Backend API" : "LocalStorage browser session"}).
                    </p>
                  </div>
                </div>
                <div className="sz-setting-row">
                  <div>
                    <strong>Sign Out</strong>
                    <p>End your current browser session on this device.</p>
                  </div>
                  <Button variant="secondary" size="sm" onClick={logout}>
                    <LogOutIcon size={15} /> Sign out
                  </Button>
                </div>
              </div>
            </div>
          )}
        </section>
      </div>
    </main>
  );
}
