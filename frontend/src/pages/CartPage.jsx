import { Trash2 } from "lucide-react";
import { Link } from "react-router-dom";
import EmptyState from "../components/EmptyState.jsx";
import { useCart } from "../context/CartContext.jsx";

export default function CartPage() {
  const { items, subtotal, updateQuantity, removeItem } = useCart();
  const shippingEstimate = subtotal >= 100 || subtotal === 0 ? 0 : 7.99;
  const estimatedTotal = subtotal + shippingEstimate;

  if (items.length === 0) {
    return (
      <EmptyState
        title="Your cart is empty"
        text="Add a few products before starting checkout."
        action={<Link className="button" to="/">Browse products</Link>}
      />
    );
  }

  return (
    <section className="two-column">
      <div className="stack">
        <div className="page-heading page-heading-compact">
          <div>
            <p className="eyebrow">Cart</p>
            <h1>Review your items</h1>
          </div>
        </div>
        <div className="cart-list">
          {items.map((item) => (
            <article className="cart-row" key={item.product}>
              <img src={item.image} alt={item.name} />
              <div>
                <h3>{item.name}</h3>
                <p className="muted">${item.price.toFixed(2)}</p>
              </div>
              <input
                type="number"
                min="1"
                max={item.countInStock}
                value={item.quantity}
                onChange={(event) => updateQuantity(item.product, Number(event.target.value))}
              />
              <strong>${(item.price * item.quantity).toFixed(2)}</strong>
              <button type="button" className="icon-button" onClick={() => removeItem(item.product)} aria-label={`Remove ${item.name}`}>
                <Trash2 size={18} />
              </button>
            </article>
          ))}
        </div>
      </div>

      <aside className="summary-panel">
        <h2>Order summary</h2>
        <div className="summary-line">
          <span>Subtotal</span>
          <strong>${subtotal.toFixed(2)}</strong>
        </div>
        <div className="summary-line">
          <span>Estimated shipping</span>
          <strong>{shippingEstimate === 0 ? "Free" : `$${shippingEstimate.toFixed(2)}`}</strong>
        </div>
        <div className="summary-line total">
          <span>Estimated total</span>
          <strong>${estimatedTotal.toFixed(2)}</strong>
        </div>
        <Link className="button button-full" to="/checkout">
          Continue to checkout
        </Link>
      </aside>
    </section>
  );
}
