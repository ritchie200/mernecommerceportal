import { ArrowLeft, ShoppingCart, Star } from "lucide-react";
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import ErrorState from "../components/ErrorState.jsx";
import LoadingState from "../components/LoadingState.jsx";
import { useCart } from "../context/CartContext.jsx";
import { getApiError, productService } from "../services/api.js";

export default function ProductDetailPage() {
  const { id } = useParams();
  const { addItem } = useCart();
  const [product, setProduct] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadProduct = async () => {
      setLoading(true);
      setError("");

      try {
        const data = await productService.detail(id);
        setProduct(data);
      } catch (requestError) {
        setError(getApiError(requestError));
      } finally {
        setLoading(false);
      }
    };

    loadProduct();
  }, [id]);

  if (loading) return <LoadingState label="Loading product" />;

  return (
    <section className="stack">
      <Link className="back-link" to="/">
        <ArrowLeft size={18} />
        Back to products
      </Link>
      <ErrorState message={error} />

      {product && (
        <div className="detail-grid">
          <img src={product.image} alt={product.name} className="detail-image" />
          <div className="detail-copy">
            <p className="eyebrow">{product.category}</p>
            <h1>{product.name}</h1>
            <p className="muted">{product.brand}</p>
            <div className="detail-rating">
              <Star size={18} fill="currentColor" />
              {product.rating.toFixed(1)} from {product.numReviews} reviews
            </div>
            <p>{product.description}</p>
            {product.features?.length > 0 && (
              <ul className="feature-list">
                {product.features.map((feature) => (
                  <li key={feature}>{feature}</li>
                ))}
              </ul>
            )}
            <div className="purchase-panel">
              <div>
                <span className="price price-large">${product.price.toFixed(2)}</span>
                <p className={product.countInStock > 0 ? "stock-good" : "stock-empty"}>
                  {product.countInStock > 0 ? `${product.countInStock} in stock` : "Out of stock"}
                </p>
              </div>
              <label>
                Quantity
                <input
                  type="number"
                  min="1"
                  max={product.countInStock || 1}
                  value={quantity}
                  onChange={(event) => setQuantity(Number(event.target.value))}
                  disabled={product.countInStock === 0}
                />
              </label>
              <button
                type="button"
                className="button"
                disabled={product.countInStock === 0}
                onClick={() => addItem(product, quantity)}
              >
                <ShoppingCart size={18} />
                Add to cart
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
