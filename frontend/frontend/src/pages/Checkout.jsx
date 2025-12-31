// src/pages/Checkout.jsx
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { toast } from "react-hot-toast";
import { CreditCard, MapPin, User, Mail, Phone, ArrowLeft } from "lucide-react";
import "./Checkout.css";

export default function Checkout() {
  const navigate = useNavigate();
  const { cart, cartTotal, clearCart } = useCart();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    address: "",
    city: "",
    state: "",
    postalCode: "",
    country: "",
    phone: "",
    paymentMethod: "card",
  });

  useEffect(() => {
    if (cart.items.length === 0) {
      toast.error("Your cart is empty");
      navigate("/cart");
    }
  }, [cart.items.length, navigate]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Validate all required fields
    if (!formData.address.trim()) {
      toast.error("Please enter your address");
      return;
    }
    if (!formData.city.trim()) {
      toast.error("Please enter your city");
      return;
    }
    if (!formData.state.trim()) {
      toast.error("Please enter your state");
      return;
    }
    if (!formData.postalCode.trim()) {
      toast.error("Please enter your postal code");
      return;
    }
    if (!formData.country.trim()) {
      toast.error("Please enter your country");
      return;
    }
    if (!formData.phone.trim()) {
      toast.error("Please enter your phone number");
      return;
    }

    setLoading(true);

    const token = localStorage.getItem("token");
    if (!token) {
      toast.error("Please login to continue");
      navigate("/login");
      setLoading(false);
      return;
    }

    try {
      const orderItems = cart.items.map((item) => ({
        name: item.name,
        quantity: item.quantity,
        image: item.images?.[0]?.url || item.image || 'https://via.placeholder.com/300',
        price: item.price,
        product: item._id,
      }));

      const orderData = {
        orderItems,
        shippingInfo: {
          address: formData.address,
          city: formData.city,
          state: formData.state,
          postalCode: formData.postalCode,
          country: formData.country,
          phoneNo: formData.phone,
        },
        itemsPrice: cartTotal,
        taxPrice: cartTotal * 0.1,
        shippingPrice: 0,
        totalPrice: cartTotal * 1.1,
        paymentMethod: formData.paymentMethod,
      };

      const response = await fetch("http://localhost:5000/api/v1/orders", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(orderData),
      });

      const data = await response.json();

      if (response.ok) {
        toast.success("Order placed successfully!");
        clearCart();
        navigate("/orders");
      } else {
        let errorMessage = "Failed to place order";
        if (data.error) {
          if (typeof data.error === 'string') {
            errorMessage = data.error;
          } else if (Array.isArray(data.error)) {
            errorMessage = data.error.join(", ");
          } else {
            errorMessage = JSON.stringify(data.error);
          }
        }
        toast.error(errorMessage);
      }
    } catch (error) {
      console.error("Checkout error:", error);
      toast.error("An error occurred. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  if (cart.items.length === 0) {
    return null;
  }

  return (
    <div className="checkout-container">
      <button onClick={() => navigate("/cart")} className="back-button">
        <ArrowLeft className="back-icon" />
        Back to Cart
      </button>

      <div className="checkout-content">
        <div className="checkout-main">
          <h1 className="checkout-title">Checkout</h1>

          <form onSubmit={handleSubmit} className="checkout-form">
            <div className="form-section">
              <h2 className="section-title">
                <MapPin className="section-icon" />
                Shipping Information
              </h2>

              <div className="form-grid">
                <div className="form-group">
                  <label htmlFor="address" className="form-label">
                    Address
                  </label>
                  <input
                    type="text"
                    id="address"
                    name="address"
                    value={formData.address}
                    onChange={handleChange}
                    className="form-input"
                    placeholder="Street address"
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="city" className="form-label">
                    City
                  </label>
                  <input
                    type="text"
                    id="city"
                    name="city"
                    value={formData.city}
                    onChange={handleChange}
                    className="form-input"
                    placeholder="City"
                    required
                    minLength={2}
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="state" className="form-label">
                    State
                  </label>
                  <input
                    type="text"
                    id="state"
                    name="state"
                    value={formData.state}
                    onChange={handleChange}
                    className="form-input"
                    placeholder="State/Province"
                    required
                    minLength={2}
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="postalCode" className="form-label">
                    Postal Code
                  </label>
                  <input
                    type="text"
                    id="postalCode"
                    name="postalCode"
                    value={formData.postalCode}
                    onChange={handleChange}
                    className="form-input"
                    placeholder="Postal code"
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="country" className="form-label">
                    Country
                  </label>
                  <input
                    type="text"
                    id="country"
                    name="country"
                    value={formData.country}
                    onChange={handleChange}
                    className="form-input"
                    placeholder="Country"
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="phone" className="form-label">
                    <Phone className="form-icon" />
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className="form-input"
                    placeholder="Phone number"
                    required
                    minLength={10}
                    pattern="[0-9+\-\s()]+"
                  />
                </div>
              </div>
            </div>

            <div className="form-section">
              <h2 className="section-title">
                <CreditCard className="section-icon" />
                Payment Method
              </h2>

              <div className="payment-methods">
                <label className="payment-option">
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="card"
                    checked={formData.paymentMethod === "card"}
                    onChange={handleChange}
                  />
                  <span>Credit/Debit Card</span>
                </label>
                <label className="payment-option">
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="paypal"
                    checked={formData.paymentMethod === "paypal"}
                    onChange={handleChange}
                  />
                  <span>PayPal</span>
                </label>
                <label className="payment-option">
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="cash"
                    checked={formData.paymentMethod === "cash"}
                    onChange={handleChange}
                  />
                  <span>Cash on Delivery</span>
                </label>
              </div>
            </div>

            <div className="button-container">
              <button
                type="submit"
                className="place-order-button"
                disabled={loading}
              >
                {loading ? "Processing..." : "Place Order"}
              </button>
            </div>
          </form>
        </div>

        <div className="checkout-summary">
          <h2 className="summary-title">Order Summary</h2>

          <div className="summary-items">
            {cart.items.map((item) => (
              <div key={item._id} className="summary-item">
                <img
                  src={
                    item.images && item.images.length > 0
                      ? item.images[0].url
                      : item.image || "https://via.placeholder.com/60"
                  }
                  alt={item.name}
                  className="summary-item-image"
                />
                <div className="summary-item-details">
                  <h4 className="summary-item-name">{item.name}</h4>
                  <p className="summary-item-quantity">
                    Qty: {item.quantity} × ₹{item.price.toFixed(2)}
                  </p>
                </div>
                <p className="summary-item-total">
                  ₹{(item.price * item.quantity).toFixed(2)}
                </p>
              </div>
            ))}
          </div>

          <div className="summary-totals">
            <div className="summary-row">
              <span>Subtotal</span>
              <span>₹{cartTotal.toFixed(2)}</span>
            </div>
            <div className="summary-row">
              <span>Tax (10%)</span>
              <span>₹{(cartTotal * 0.1).toFixed(2)}</span>
            </div>
            <div className="summary-row total-row">
              <span>Total</span>
              <span>₹{(cartTotal * 1.1).toFixed(2)}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
