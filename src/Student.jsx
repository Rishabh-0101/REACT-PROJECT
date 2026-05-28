import React from "react";
import { FaHeart } from "react-icons/fa";

function Student({ product, addToCart, addToWishlist, buyNow }) {
  const discount = Math.round(
    ((product.oldPrice - product.price) / product.oldPrice) * 100
  );

  return (
    <div className="product-card">
      <div className="discount-badge">{discount}% OFF</div>

      <img
        src={product.image}
        alt={product.name}
        className="product-image"
      />

      <div className="product-body">
        <p className="product-category">{product.category}</p>

        <h3 className="product-title">{product.name}</h3>

        <div className="rating">⭐ {product.rating}</div>

        <div className="price-section">
          <span className="new-price">₹{product.price}</span>

          <span className="old-price">₹{product.oldPrice}</span>
        </div>

        <div className="product-actions">
          {/* BUY NOW */}
          <button
            className="buy-btn"
            onClick={() => {
              if (buyNow) {
                buyNow(product);
              }
            }}
          >
            Buy Now
          </button>

          {/* CART */}
          <button
            className="cart-btn"
            onClick={() => addToCart(product)}
          >
            Add to Cart
          </button>

          {/* WISHLIST */}
          <button
            className="wishlist-btn"
            onClick={() => addToWishlist(product)}
          >
            <FaHeart /> Wishlist
          </button>
        </div>
      </div>
    </div>
  );
}

export default Student;