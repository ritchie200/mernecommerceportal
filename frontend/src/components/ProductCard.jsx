import { Link } from "react-router-dom";
import { ShoppingCart, Star } from "lucide-react";
import { useCart } from "../context/CartContext.jsx";

export default function ProductCard({ product }) {
  const { addItem } = useCart();
  const isSoldOut = product.countInStock === 0;

  return (
    <article className="product-card">
      <Link to={`/products/${product._id}`} className="product-image-link">
        <img src={product.image} alt={product.name} className="product-image" />
      </Link>
      <div className="product-card-body">
        <div>
          <p className="eyebrow">{product.category}</p>
          <Link to={`/products/${product._id}`} className="product-title">
            {product.name}
          </Link>
          <p className="muted">{product.brand}</p>
        </div>
        <div className="product-meta">
          <span className="price">${product.price.toFixed(2)}</span>
          <span className="rating">
            <Star size={16} fill="currentColor" />
            {product.rating.toFixed(1)}
          </span>
        </div>
        <button
          type="button"
          className="button button-full"
          disabled={isSoldOut}
          onClick={() => addItem(product, 1)}
        >
          <ShoppingCart size={18} />
          {isSoldOut ? "Sold out" : "Add to cart"}
        </button>
      </div>
    </article>
  );
}
