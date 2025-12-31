// src/pages/Cart.jsx
import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { Trash2 } from "lucide-react";
import "./Cart.css";

export default function Cart() {
  const navigate = useNavigate();
  const {
    cart,
    removeFromCart,
    updateQuantity,
    cartTotal,
    itemCount,
    clearCart,
  } = useCart();

  if (itemCount === 0) {
    return (
      <div className="empty-cart">
        <h2 className="empty-cart-title">Your cart is empty</h2>
        <p className="empty-cart-message">
          Looks like you haven't added anything to your cart yet.
        </p>
        <Link to="/" className="continue-shopping">
          Continue Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="cart-container">
      <div className="cart-content">
        <h1 className="cart-title">Shopping Cart</h1>

        <div className="cart-layout">
          <section className="cart-items">
            <ul>
              {cart.items.map((item) => (
                <li key={item._id} className="cart-item">
                  <img
                    src={item.images && item.images.length > 0 ? item.images[0].url : (item.image || 'https://via.placeholder.com/150')}
                    alt={item.name}
                    className="cart-item-image"
                  />

                  <div className="cart-item-details">
                    <div className="cart-item-header">
                      <h3 className="cart-item-name">
                        <Link to={`/product/${item._id}`}>
                          {item.name}
                        </Link>
                      </h3>
                      <p className="cart-item-price">₹{item.price.toFixed(2)}</p>
                    </div>

                    <div className="cart-item-actions">
                      <select
                        value={item.quantity}
                        onChange={(e) =>
                          updateQuantity(item._id, Number(e.target.value))
                        }
                        className="quantity-selector"
                      >
                        {[...Array(10).keys()].map((num) => (
                          <option key={num + 1} value={num + 1}>
                            {num + 1}
                          </option>
                        ))}
                      </select>

                      <button
                        type="button"
                        onClick={() => removeFromCart(item._id)}
                        className="remove-button"
                      >
                        <Trash2 className="remove-icon" />
                        <span>Remove</span>
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </section>

          {/* Order summary */}
          <section className="cart-summary">
            <h2 className="summary-title">Order Summary</h2>

            <div>
              <div className="summary-row">
                <span>Subtotal</span>
                <span>₹{cartTotal.toFixed(2)}</span>
              </div>
              <div className="summary-row">
                <span>Tax (10%)</span>
                <span>₹{(cartTotal * 0.1).toFixed(2)}</span>
              </div>
              <div className="summary-row">
                <span className="summary-total">Order Total</span>
                <span className="summary-total">₹{(cartTotal * 1.1).toFixed(2)}</span>
              </div>
            </div>

            <button
              onClick={() => navigate("/checkout")}
              className="checkout-button"
            >
              Proceed to Checkout
            </button>
            
            <div className="continue-shopping-container">
              <Link to="/" className="continue-shopping">
                Continue Shopping
              </Link>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}