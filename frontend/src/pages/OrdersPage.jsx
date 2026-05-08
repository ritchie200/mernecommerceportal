import { useEffect, useState } from "react";
import EmptyState from "../components/EmptyState.jsx";
import ErrorState from "../components/ErrorState.jsx";
import LoadingState from "../components/LoadingState.jsx";
import { getApiError, orderService } from "../services/api.js";

export default function OrdersPage() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadOrders = async () => {
      try {
        const data = await orderService.mine();
        setOrders(data);
      } catch (requestError) {
        setError(getApiError(requestError));
      } finally {
        setLoading(false);
      }
    };

    loadOrders();
  }, []);

  if (loading) return <LoadingState label="Loading orders" />;

  return (
    <section className="stack">
      <div className="page-heading page-heading-compact">
        <div>
          <p className="eyebrow">Orders</p>
          <h1>Your order history</h1>
        </div>
      </div>
      <ErrorState message={error} />
      {orders.length === 0 ? (
        <EmptyState title="No orders yet" text="Placed orders will show up here." />
      ) : (
        <div className="order-list">
          {orders.map((order) => (
            <article className="order-card" key={order._id}>
              <div className="order-card-header">
                <div>
                  <strong>Order #{order._id.slice(-8).toUpperCase()}</strong>
                  <p className="muted">{new Date(order.createdAt).toLocaleDateString()}</p>
                </div>
                <span className={`status status-${order.status.toLowerCase()}`}>{order.status}</span>
              </div>
              <div className="order-items">
                {order.orderItems.map((item) => (
                  <div key={item.product} className="order-item">
                    <span>{item.name}</span>
                    <span>
                      {item.quantity} x ${item.price.toFixed(2)}
                    </span>
                  </div>
                ))}
              </div>
              <div className="summary-line total">
                <span>Total</span>
                <strong>${order.totalPrice.toFixed(2)}</strong>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
