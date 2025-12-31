// src/pages/Orders.jsx
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Package, Calendar, DollarSign, Truck } from "lucide-react";
import { toast } from "react-hot-toast";
import "./Orders.css";

export default function Orders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOrders = async () => {
      const token = localStorage.getItem("token");
      if (!token) {
        toast.error("Please login to view orders");
        setLoading(false);
        return;
      }

      try {
        const response = await fetch(
          "http://localhost:5000/api/v1/orders/myorders",
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        const data = await response.json();

        if (response.ok && data.success) {
          setOrders(data.data || []);
        } else {
          toast.error(data.error || "Failed to load orders");
        }
      } catch (error) {
        console.error("Error fetching orders:", error);
        toast.error("An error occurred. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, []);

  const formatDate = (dateString) => {
    if (!dateString) return "N/A";
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  const getStatusBadge = (order) => {
    if (order.isDelivered) {
      return <span className="status-badge delivered">Delivered</span>;
    } else if (order.isPaid) {
      return <span className="status-badge processing">Processing</span>;
    } else {
      return <span className="status-badge pending">Pending</span>;
    }
  };

  if (loading) {
    return (
      <div className="orders-loading">
        <div className="spinner"></div>
      </div>
    );
  }

  if (orders.length === 0) {
    return (
      <div className="orders-container">
        <div className="empty-orders">
          <Package className="empty-icon" />
          <h2 className="empty-title">No Orders Yet</h2>
          <p className="empty-message">
            You haven't placed any orders yet. Start shopping to see your orders
            here!
          </p>
          <Link to="/" className="shop-button">
            Start Shopping
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="orders-container">
      <h1 className="orders-title">My Orders</h1>

      <div className="orders-list">
        {orders.map((order) => (
          <div key={order._id} className="order-card">
            <div className="order-header">
              <div className="order-info">
                <h3 className="order-id">
                  <Package className="order-icon" />
                  Order #{order._id.slice(-8).toUpperCase()}
                </h3>
                <p className="order-date">
                  <Calendar className="date-icon" />
                  {formatDate(order.createdAt)}
                </p>
              </div>
              {getStatusBadge(order)}
            </div>

            <div className="order-items">
              {order.orderItems?.map((item, index) => (
                <div key={index} className="order-item">
                  <img
                    src={
                      item.image ||
                      "https://via.placeholder.com/80"
                    }
                    alt={item.name}
                    className="order-item-image"
                  />
                  <div className="order-item-details">
                    <h4 className="order-item-name">{item.name}</h4>
                    <p className="order-item-quantity">
                      Quantity: {item.quantity}
                    </p>
                  </div>
                  <p className="order-item-price">
                    ₹{(item.price * item.quantity).toFixed(2)}
                  </p>
                </div>
              ))}
            </div>

            <div className="order-footer">
              <div className="order-shipping">
                <Truck className="shipping-icon" />
                <div>
                  <p className="shipping-label">Shipping Address</p>
                  <p className="shipping-address">
                    {order.shippingInfo?.address}, {order.shippingInfo?.city},{" "}
                    {order.shippingInfo?.postalCode}, {order.shippingInfo?.country}
                  </p>
                </div>
              </div>

              <div className="order-total">
                <DollarSign className="total-icon" />
                <div>
                  <p className="total-label">Total</p>
                  <p className="total-amount">₹{order.totalPrice?.toFixed(2)}</p>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
