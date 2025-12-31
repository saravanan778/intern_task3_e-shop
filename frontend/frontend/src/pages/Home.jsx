// src/pages/Home.jsx
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ShoppingCart, Star } from "lucide-react";
import { useCart } from "../context/CartContext";
import "./Home.css";

export default function Home() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const { addToCart } = useCart();

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await fetch("http://localhost:5000/api/v1/products");
        const data = await response.json();
        if (data.success && data.data) {
          setProducts(Array.isArray(data.data) ? data.data : []);
        } else if (Array.isArray(data)) {
          setProducts(data);
        } else {
          setProducts([]);
        }
      } catch (error) {
        console.error("Error fetching products:", error);
        setProducts([]);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  if (loading) {
    return (
      <div className="loading-spinner">
        <div className="spinner"></div>
      </div>
    );
  }

  return (
    <div className="home-container">
      <div className="home-content">
        <h2 className="home-title">Featured Products</h2>

        {products.length === 0 ? (
          <div className="no-products">
            <p>No products available at the moment. Please check back later!</p>
          </div>
        ) : (
          <div className="products-grid">
            {products.map((product) => (
            <div key={product._id} className="product-card">
              <div className="product-image-container">
                <img
                  src={
                    product.images && product.images.length > 0
                      ? product.images[0].url
                      : "https://via.placeholder.com/300"
                  }
                  alt={product.name}
                  className="product-image"
                />
              </div>
              <div className="product-info">
                <h3 className="product-name">
                  <Link to={`/product/${product._id}`}>
                    {product.name}
                  </Link>
                </h3>
                <p className="product-price">₹{product.price.toFixed(2)}</p>
                <div className="product-rating">
                  {[0, 1, 2, 3, 4].map((rating) => (
                    <Star
                      key={rating}
                      className={`star-icon ${
                        rating < (product.ratings || 0) ? "filled" : ""
                      }`}
                      fill={rating < (product.ratings || 0) ? "currentColor" : "none"}
                    />
                  ))}
                </div>
                <button
                  onClick={() => addToCart(product)}
                  className="add-to-cart-btn"
                >
                  <ShoppingCart className="add-to-cart-icon" />
                  Add to Cart
                </button>
              </div>
            </div>
          ))}
          </div>
        )}
      </div>
    </div>
  );
}
