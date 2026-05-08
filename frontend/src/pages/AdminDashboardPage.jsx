import { Boxes, ClipboardList, DollarSign, Users } from "lucide-react";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import ErrorState from "../components/ErrorState.jsx";
import LoadingState from "../components/LoadingState.jsx";
import { adminService, getApiError } from "../services/api.js";

export default function AdminDashboardPage() {
  const [summary, setSummary] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadSummary = async () => {
      try {
        const data = await adminService.summary();
        setSummary(data);
      } catch (requestError) {
        setError(getApiError(requestError));
      } finally {
        setLoading(false);
      }
    };

    loadSummary();
  }, []);

  if (loading) return <LoadingState label="Loading dashboard" />;

  return (
    <section className="stack">
      <div className="page-heading page-heading-compact">
        <div>
          <p className="eyebrow">Admin</p>
          <h1>Dashboard</h1>
        </div>
        <div className="button-row">
          <Link className="button button-muted" to="/admin/products">Products</Link>
          <Link className="button button-muted" to="/admin/orders">Orders</Link>
        </div>
      </div>
      <ErrorState message={error} />
      {summary && (
        <>
          <div className="metric-grid">
            <Metric icon={<DollarSign size={20} />} label="Revenue" value={`$${summary.metrics.revenue.toFixed(2)}`} />
            <Metric icon={<ClipboardList size={20} />} label="Orders" value={summary.metrics.orders} />
            <Metric icon={<Boxes size={20} />} label="Products" value={summary.metrics.products} />
            <Metric icon={<Users size={20} />} label="Users" value={summary.metrics.users} />
          </div>

          <div className="admin-grid">
            <section className="panel">
              <h2>Recent orders</h2>
              <div className="table-wrap">
                <table>
                  <thead>
                    <tr>
                      <th>Order</th>
                      <th>Customer</th>
                      <th>Status</th>
                      <th>Total</th>
                    </tr>
                  </thead>
                  <tbody>
                    {summary.recentOrders.map((order) => (
                      <tr key={order._id}>
                        <td>#{order._id.slice(-8).toUpperCase()}</td>
                        <td>{order.user?.name || "Deleted user"}</td>
                        <td>{order.status}</td>
                        <td>${order.totalPrice.toFixed(2)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
            <section className="panel">
              <h2>Low stock</h2>
              <div className="low-stock-list">
                {summary.lowStockProducts.map((product) => (
                  <div key={product._id} className="summary-line">
                    <span>{product.name}</span>
                    <strong>{product.countInStock}</strong>
                  </div>
                ))}
                {summary.lowStockProducts.length === 0 && <p className="muted">No low stock products.</p>}
              </div>
            </section>
          </div>
        </>
      )}
    </section>
  );
}

function Metric({ icon, label, value }) {
  return (
    <article className="metric-card">
      <span>{icon}</span>
      <p>{label}</p>
      <strong>{value}</strong>
    </article>
  );
}
