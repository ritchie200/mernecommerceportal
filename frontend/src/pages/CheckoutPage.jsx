import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import EmptyState from "../components/EmptyState.jsx";
import ErrorState from "../components/ErrorState.jsx";
import { useCart } from "../context/CartContext.jsx";
import { getApiError, orderService } from "../services/api.js";

const initialAddress = {
  fullName: "",
  address: "",
  city: "",
  postalCode: "",
  country: "",
  phone: ""
};

export default function CheckoutPage() {
  const { items, subtotal, clearCart } = useCart();
  const [shippingAddress, setShippingAddress] = useState(initialAddress);
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const navigate = useNavigate();

  const shippingPrice = subtotal >= 100 || subtotal === 0 ? 0 : 7.99;
  const taxPrice = subtotal * 0.08;
  const totalPrice = subtotal + shippingPrice + taxPrice;

  if (items.length === 0) {
    return (
      <EmptyState
        title="Nothing to check out"
        text="Your cart is empty."
        action={<Link className="button" to="/">Browse products</Link>}
      />
    );
  }

  const updateAddress = (event) => {
    setShippingAddress((current) => ({
      ...current,
      [event.target.name]: event.target.value
    }));
  };

  const submitOrder = async (event) => {
    event.preventDefault();
    setSubmitting(true);
    setError("");

    try {
      await orderService.create({
        orderItems: items.map((item) => ({
          product: item.product,
          quantity: item.quantity
        })),
        shippingAddress
      });
      clearCart();
      navigate("/orders");
    } catch (requestError) {
      setError(getApiError(requestError));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="two-column">
      <form className="form-panel" onSubmit={submitOrder}>
        <div className="page-heading page-heading-compact">
          <div>
            <p className="eyebrow">Checkout</p>
            <h1>Shipping details</h1>
          </div>
        </div>
        <ErrorState message={error} />
        <div className="form-grid">
          <label>
            Full name
            <input name="fullName" value={shippingAddress.fullName} onChange={updateAddress} required />
          </label>
          <label>
            Phone
            <input name="phone" value={shippingAddress.phone} onChange={updateAddress} required />
          </label>
          <label className="span-2">
            Address
            <input name="address" value={shippingAddress.address} onChange={updateAddress} required />
          </label>
          <label>
            City
            <input name="city" value={shippingAddress.city} onChange={updateAddress} required />
          </label>
          <label>
            Postal code
            <input name="postalCode" value={shippingAddress.postalCode} onChange={updateAddress} required />
          </label>
          <label className="span-2">
            Country
            <input name="country" value={shippingAddress.country} onChange={updateAddress} required />
          </label>
        </div>
        <p className="muted">Payment is intentionally left as pay on delivery for this MVP.</p>
        <button className="button" type="submit" disabled={submitting}>
          {submitting ? "Placing order..." : "Place order"}
        </button>
      </form>

      <aside className="summary-panel">
        <h2>Order total</h2>
        <div className="summary-line">
          <span>Items</span>
          <strong>${subtotal.toFixed(2)}</strong>
        </div>
        <div className="summary-line">
          <span>Shipping</span>
          <strong>{shippingPrice === 0 ? "Free" : `$${shippingPrice.toFixed(2)}`}</strong>
        </div>
        <div className="summary-line">
          <span>Tax</span>
          <strong>${taxPrice.toFixed(2)}</strong>
        </div>
        <div className="summary-line total">
          <span>Total</span>
          <strong>${totalPrice.toFixed(2)}</strong>
        </div>
      </aside>
    </section>
  );
}
