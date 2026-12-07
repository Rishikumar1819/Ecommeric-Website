import { lazy, Suspense } from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import LoadingSpinner from "../components/common/LoadingSpinner";
import ProtectedRoute from "../components/common/ProtectedRoute";
import { ProductCardSkeleton } from "../components/common/Skeleton";
import StorefrontLayout from "../layouts/StorefrontLayout";
import Home from "../pages/Home";

const Products = lazy(() => import("../pages/Products"));
const ProductDetails = lazy(() => import("../pages/ProductDetails"));
const Cart = lazy(() => import("../pages/Cart"));
const Checkout = lazy(() => import("../pages/Checkout"));
const Wishlist = lazy(() => import("../pages/Wishlist"));
const MyOrders = lazy(() => import("../pages/MyOrders"));
const Login = lazy(() => import("../pages/Login"));
const Signup = lazy(() => import("../pages/Signup"));
const Profile = lazy(() => import("../pages/Profile"));
const AdminDashboard = lazy(() => import("../pages/AdminDashboard"));
const About = lazy(() => import("../pages/About"));
const Contact = lazy(() => import("../pages/Contact"));
const Faq = lazy(() => import("../pages/Faq"));
const HelpCenter = lazy(() => import("../pages/HelpCenter"));
const PolicyPage = lazy(() => import("../pages/PolicyPage"));
const NotFound = lazy(() => import("../pages/NotFound"));

function RouteFallback() {
  return (
    <main className="page-shell">
      <LoadingSpinner label="Loading page..." />
      <div className="sz-products-grid" aria-hidden="true">
        {[1, 2, 3, 4].map((n) => (
          <ProductCardSkeleton key={n} />
        ))}
      </div>
    </main>
  );
}

function WithStorefront({ children }) {
  return <StorefrontLayout>{children}</StorefrontLayout>;
}

export default function AppRoutes() {
  return (
    <Suspense fallback={<RouteFallback />}>
      <Routes>
        <Route path="/" element={<WithStorefront><Home /></WithStorefront>} />
        <Route path="/products" element={<WithStorefront><Products /></WithStorefront>} />
        <Route path="/product/:id" element={<WithStorefront><ProductDetails /></WithStorefront>} />
        <Route path="/cart" element={<WithStorefront><Cart /></WithStorefront>} />
        <Route path="/checkout" element={<WithStorefront><Checkout /></WithStorefront>} />
        <Route path="/wishlist" element={<WithStorefront><Wishlist /></WithStorefront>} />
        <Route path="/orders" element={<WithStorefront><MyOrders /></WithStorefront>} />
        <Route path="/login" element={<WithStorefront><Login /></WithStorefront>} />
        <Route path="/signup" element={<WithStorefront><Signup /></WithStorefront>} />
        <Route
          path="/profile"
          element={
            <WithStorefront>
              <ProtectedRoute>
                <Profile />
              </ProtectedRoute>
            </WithStorefront>
          }
        />

        {/* Additional Informational & Policy Pages */}
        <Route path="/about" element={<WithStorefront><About /></WithStorefront>} />
        <Route path="/contact" element={<WithStorefront><Contact /></WithStorefront>} />
        <Route path="/faq" element={<WithStorefront><Faq /></WithStorefront>} />
        <Route path="/help" element={<WithStorefront><HelpCenter /></WithStorefront>} />
        <Route path="/privacy-policy" element={<WithStorefront><PolicyPage type="privacy" /></WithStorefront>} />
        <Route path="/terms" element={<WithStorefront><PolicyPage type="terms" /></WithStorefront>} />
        <Route path="/shipping-policy" element={<WithStorefront><PolicyPage type="shipping" /></WithStorefront>} />
        <Route path="/return-policy" element={<WithStorefront><PolicyPage type="returns" /></WithStorefront>} />

        {/* Dedicated Admin Console Interface */}
        <Route path="/admin" element={<AdminDashboard />} />

        {/* Legacy / fallback redirects */}
        <Route path="/home" element={<Navigate to="/" replace />} />
        <Route path="*" element={<WithStorefront><NotFound /></WithStorefront>} />
      </Routes>
    </Suspense>
  );
}
