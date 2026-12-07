import { useState } from "react";
import Breadcrumb from "../components/common/Breadcrumb";
import Button from "../components/common/Button";
import CatalogImage from "../components/common/CatalogImage";
import EmptyState from "../components/common/EmptyState";
import { EyeIcon, PackageIcon } from "../components/common/Icons";
import Modal from "../components/common/Modal";
import { useStore } from "../context/StoreContext";
import { useSeo } from "../hooks/useSeo";
import { formatPrice } from "../utils/formatters";
import "./MyOrders.css";

export default function MyOrders() {
  const { orders } = useStore();
  const [selectedOrder, setSelectedOrder] = useState(null);

  useSeo({
    title: "My Orders",
    description: "View your ShopZone order history, purchased items, and delivery details.",
    canonicalPath: "/orders",
  });

  return (
    <main className="page-shell page-shell--narrow">
      <Breadcrumb items={[{ label: "Home", to: "/" }, { label: "My Orders" }]} />

      <header className="sz-page-head">
        <h1>My Orders</h1>
        <p>
          {orders.length} {orders.length === 1 ? "order" : "orders"} recorded
        </p>
      </header>

      {orders.length === 0 ? (
        <EmptyState
          icon={<PackageIcon size={26} />}
          title="No orders yet"
          description="When you place an order at checkout, your order summary and items will appear here."
          actionLabel="Start Shopping"
          actionTo="/products"
        />
      ) : (
        <div className="sz-orders-list">
          {orders.map((order) => (
            <article className="sz-order-card" key={order.id}>
              <header className="sz-order-card__head">
                <div>
                  <h2>Order #{order.id}</h2>
                  {order.date && <p>Placed on {order.date}</p>}
                </div>
                <div className="sz-order-card__head-right">
                  {order.status && <span className="sz-order-status">{order.status}</span>}
                  <Button
                    variant="secondary"
                    size="sm"
                    onClick={() => setSelectedOrder(order)}
                  >
                    <EyeIcon size={15} /> View Details
                  </Button>
                </div>
              </header>

              <div className="sz-order-card__items">
                {order.items.map((item) => (
                  <div className="sz-order-item" key={item.id}>
                    <CatalogImage src={item.image} alt={item.name} className="sz-order-item__img" loading="lazy" />
                    <div className="sz-order-item__meta">
                      <h3>{item.name}</h3>
                      <p>Qty {item.quantity} &middot; {formatPrice(item.price)} each</p>
                    </div>
                    <strong className="sz-order-item__total">
                      {formatPrice(item.price * item.quantity)}
                    </strong>
                  </div>
                ))}
              </div>

              <footer className="sz-order-card__foot">
                <div className="sz-order-card__meta">
                  {order.payment && <span>Payment: {order.payment}</span>}
                  {order.shippingAddress?.city && (
                    <span>
                      Deliver to: {order.shippingAddress.city}, {order.shippingAddress.state} {order.shippingAddress.pincode}
                    </span>
                  )}
                </div>
                <strong className="sz-order-card__grand">
                  Total {formatPrice(order.total)}
                </strong>
              </footer>
            </article>
          ))}
        </div>
      )}

      {selectedOrder && (
        <Modal
          title={`Order #${selectedOrder.id}`}
          onClose={() => setSelectedOrder(null)}
          size="md"
        >
          <div className="sz-order-modal">
            <div className="sz-order-modal__meta">
              {selectedOrder.date && <p><strong>Date:</strong> {selectedOrder.date}</p>}
              {selectedOrder.status && <p><strong>Status:</strong> {selectedOrder.status}</p>}
              {selectedOrder.payment && <p><strong>Payment Method:</strong> {selectedOrder.payment}</p>}
            </div>

            {selectedOrder.shippingAddress && (
              <div className="sz-order-modal__addr">
                <h3>Delivery Address</h3>
                <p>
                  {selectedOrder.customer?.name && <>{selectedOrder.customer.name}<br /></>}
                  {selectedOrder.shippingAddress.address}<br />
                  {selectedOrder.shippingAddress.city}, {selectedOrder.shippingAddress.state}{" "}
                  {selectedOrder.shippingAddress.pincode}
                </p>
              </div>
            )}

            {Array.isArray(selectedOrder.timeline) && selectedOrder.timeline.length > 0 && (
              <div className="sz-order-modal__timeline">
                <h3>Tracking Timeline</h3>
                <ul>
                  {selectedOrder.timeline.map((entry, idx) => (
                    <li key={idx}>
                      <strong>{entry.label}</strong>
                      {entry.timestamp && <small>{entry.timestamp}</small>}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="sz-order-modal__items">
              <h3>Items</h3>
              {selectedOrder.items.map((item) => (
                <div key={item.id} className="sz-order-modal__item">
                  <span>{item.name} &times; {item.quantity}</span>
                  <strong>{formatPrice(item.price * item.quantity)}</strong>
                </div>
              ))}
              <div className="sz-order-modal__total">
                <strong>Order Total</strong>
                <strong>{formatPrice(selectedOrder.total)}</strong>
              </div>
            </div>
          </div>
        </Modal>
      )}
    </main>
  );
}
