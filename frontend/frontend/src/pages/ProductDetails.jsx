// src/pages/ProductDetails.jsx
import { useEffect, useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { Star, ShoppingCart, ArrowLeft, Plus, Minus } from "lucide-react";
import { useCart } from "../context/CartContext";
import { toast } from "react-hot-toast";
import "./ProductDetails.css";

export default function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);
  const { addToCart } = useCart();

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const response = await fetch(`http://localhost:5000/api/v1/products/${id}`);
        const data = await response.json();
        if (data.success && data.data) {
          setProduct(data.data);
        } else {
          toast.error("Product not found");
          navigate("/");
        }
      } catch (error) {
        console.error("Error fetching product:", error);
        toast.error("Failed to load product");
        navigate("/");
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id, navigate]);

  const handleAddToCart = () => {
    if (product) {
      for (let i = 0; i < quantity; i++) {
        addToCart(product);
      }
      toast.success(`Added ${quantity} item(s) to cart`);
    }
  };

  const handleQuantityChange = (delta) => {
    setQuantity((prev) => {
      const newQuantity = prev + delta;
      if (newQuantity < 1) return 1;
      if (product && newQuantity > product.stock) return product.stock;
      return newQuantity;
    });
  };

  if (loading) {
    return (
      <div className="product-details-loading">
        <div className="spinner"></div>
      </div>
    );
  }

  if (!product) {
    return null;
  }

  return (
    <div className="product-details-container">
      <button onClick={() => navigate(-1)} className="back-button">
        <ArrowLeft className="back-icon" />
        Back
      </button>

      <div className="product-details-content">
        <div className="product-details-image-section">
          <div className="product-main-image">
            <img
              src={
                product.images && product.images.length > 0
                  ? `http://localhost:5000/${product.images[0].url}`
                  : "https://via.placeholder.com/600"
              }
              alt={product.name}
            />
          </div>
          {product.images && product.images.length > 1 && (
            <div className="product-thumbnails">
              {product.images.slice(0, 4).map((image, index) => (
                <img
                  key={index}
                  src={`http://localhost:5000/${image.url}`}
                  alt={`${product.name} ${index + 1}`}
                  className="thumbnail"
                />
              ))}
            </div>
          )}
        </div>

        <div className="product-details-info">
          <h1 className="product-details-name">{product.name}</h1>

          <div className="product-details-rating">
            <div className="rating-stars">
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
            <span className="rating-text">
              {product.ratings?.toFixed(1) || "0.0"} ({product.numOfReviews || 0} reviews)
            </span>
          </div>

          <div className="product-details-price">
            <span className="price-amount">₹{product.price?.toFixed(2)}</span>
            {product.stock > 0 ? (
              <span className="stock-badge in-stock">In Stock</span>
            ) : (
              <span className="stock-badge out-of-stock">Out of Stock</span>
            )}
          </div>

          <div className="product-details-description">
            <h3>Description</h3>
            <p>{product.description || "No description available."}</p>
          </div>

          <div className="product-details-meta">
            <div className="meta-item">
              <span className="meta-label">Category:</span>
              <span className="meta-value">{product.category || "N/A"}</span>
            </div>
            <div className="meta-item">
              <span className="meta-label">Seller:</span>
              <span className="meta-value">{product.seller || "N/A"}</span>
            </div>
            <div className="meta-item">
              <span className="meta-label">Stock:</span>
              <span className="meta-value">{product.stock || 0} available</span>
            </div>
          </div>

          <div className="product-details-actions">
            <div className="quantity-selector-group">
              <label className="quantity-label">Quantity:</label>
              <div className="quantity-controls">
                <button
                  type="button"
                  onClick={() => handleQuantityChange(-1)}
                  className="quantity-button"
                  disabled={quantity <= 1}
                >
                  <Minus className="quantity-icon" />
                </button>
                <span className="quantity-value">{quantity}</span>
                <button
                  type="button"
                  onClick={() => handleQuantityChange(1)}
                  className="quantity-button"
                  disabled={quantity >= product.stock}
                >
                  <Plus className="quantity-icon" />
                </button>
              </div>
            </div>

            <button
              onClick={handleAddToCart}
              className="add-to-cart-button"
              disabled={product.stock === 0}
            >
              <ShoppingCart className="button-icon" />
              Add to Cart
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
