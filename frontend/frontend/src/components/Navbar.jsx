// src/components/Navbar.jsx
import { Link, useNavigate } from "react-router-dom";
import { ShoppingCart, User, Home, Package, LogOut } from "lucide-react";
import { useCart } from "../context/CartContext";
import { useState, useEffect } from "react";
import "./Navbar.css";

export default function Navbar() {
  const { itemCount } = useCart();
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem("token");
    setIsAuthenticated(!!token);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    setIsAuthenticated(false);
    navigate("/");
    window.location.reload();
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <div className="navbar-content">
          <div>
            <Link to="/" className="navbar-logo">
              <span>E-Shop</span>
            </Link>
          </div>
          <div className="nav-links">
            <Link to="/" className="nav-link">
              <Home className="nav-icon" />
              Home
            </Link>
            <Link to="/cart" className="nav-link cart-link">
              <ShoppingCart className="nav-icon" />
              Cart
              {itemCount > 0 && <span className="cart-badge">{itemCount}</span>}
            </Link>
            {isAuthenticated ? (
              <>
                <Link to="/orders" className="nav-link">
                  <Package className="nav-icon" />
                  Orders
                </Link>
                <button onClick={handleLogout} className="nav-link logout-button">
                  <LogOut className="nav-icon" />
                  Logout
                </button>
              </>
            ) : (
              <Link to="/login" className="nav-link">
                <User className="nav-icon" />
                Login
              </Link>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}