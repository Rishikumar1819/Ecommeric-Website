import Breadcrumb from "../components/common/Breadcrumb";
import EmptyState from "../components/common/EmptyState";
import { HeartIcon } from "../components/common/Icons";
import ProductGrid from "../components/products/ProductGrid";
import { useStore } from "../context/StoreContext";
import { useSeo } from "../hooks/useSeo";

export default function Wishlist() {
  const { wishlist, moveToCart } = useStore();

  useSeo({
    title: "My Wishlist",
    description: "View and manage your saved products on ShopZone.",
    canonicalPath: "/wishlist",
  });

  return (
    <main className="page-shell">
      <Breadcrumb items={[{ label: "Home", to: "/" }, { label: "Wishlist" }]} />

      <header className="sz-page-head">
        <h1>My Wishlist</h1>
        <p aria-live="polite">
          {wishlist.length} saved {wishlist.length === 1 ? "item" : "items"}
        </p>
      </header>

      {wishlist.length === 0 ? (
        <EmptyState
          icon={<HeartIcon size={26} />}
          title="No saved products yet"
          description="Tap the heart icon on any product card or product page to save items for later."
          actionLabel="Explore Catalog"
          actionTo="/products"
        />
      ) : (
        <ProductGrid items={wishlist} saved onMoveToCart={moveToCart} />
      )}
    </main>
  );
}
