import { LogOut, Package, ShoppingCart, UserRound } from "lucide-react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";
import { useCart } from "../context/CartContext.jsx";

export default function Navbar() {
  const { user, isAuthenticated, isAdmin, logout } = useAuth();
  const { itemCount } = useCart();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <header className="site-header">
      <div className="nav-wrap">
        <Link to="/" className="brand">
          <Package size={24} />
          <span>Commerce Portal</span>
        </Link>

        <nav className="nav-links" aria-label="Primary navigation">
          <NavLink to="/">Products</NavLink>
          {isAuthenticated && <NavLink to="/orders">My Orders</NavLink>}
          {isAdmin && <NavLink to="/admin">Admin</NavLink>}
        </nav>

        <div className="nav-actions">
          <Link to="/cart" className="icon-button" aria-label="Cart">
            <ShoppingCart size={20} />
            {itemCount > 0 && <span className="cart-badge">{itemCount}</span>}
          </Link>
          {isAuthenticated ? (
            <>
              <span className="user-chip">
                <UserRound size={16} />
                {user?.name}
              </span>
              <button className="icon-button" type="button" onClick={handleLogout} aria-label="Log out">
                <LogOut size={20} />
              </button>
            </>
          ) : (
            <Link to="/login" className="button button-small">
              Login
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}
