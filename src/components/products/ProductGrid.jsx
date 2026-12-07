import { useState } from "react";
import { useStore } from "../../context/StoreContext";
import ProductCard from "./ProductCard";
import QuickViewModal from "./QuickViewModal";

export default function ProductGrid({
  items = [],
  saved = false,
  heading = "h2",
  viewMode = "grid",
  onMoveToCart,
}) {
  const { wishlist, toggleWishlist, addToCart } = useStore();
  const [quickViewItem, setQuickViewItem] = useState(null);

  return (
    <>
      <div className={viewMode === "list" ? "sz-products-list" : "sz-products-grid"}>
        {items.map((item) => (
          <ProductCard
            key={item.id}
            item={item}
            wishlist={wishlist}
            toggleWishlist={toggleWishlist}
            addToCart={saved && onMoveToCart ? onMoveToCart : addToCart}
            onQuickView={setQuickViewItem}
            saved={saved}
            heading={heading}
            viewMode={viewMode}
          />
        ))}
      </div>

      {quickViewItem && (
        <QuickViewModal product={quickViewItem} onClose={() => setQuickViewItem(null)} />
      )}
    </>
  );
}
