import { useState } from "react";
import Toast from "./Toast";
import useCart from "../hooks/useCart";

function ProductCard({ product }) {
  const { addToCart } = useCart();
  const [toastVisible, setToastVisible] = useState(false);
  const inStock = product.stock > 0;

  function handleAddToCart() {
    addToCart(product);
    setToastVisible(true);
  }

  return (
    <div className="card">
      <div className="card-image-wrap">
        <span className={inStock ? "in-stock-badge" : "out-stock-badge"}>
          {inStock ? "In Stock" : "Out of Stock"}
        </span>
        <img src={product.thumbnail} alt={product.title} />
      </div>

      <div className="card-body">
        <div className="card-meta">
          <span className="card-category">{product.category}</span>
          <span className="card-rating">★ {product.rating?.toFixed(1)}</span>
        </div>

        <h3 className="card-title">{product.title}</h3>
        <p className="card-price">${product.price}</p>

        <button
          className="btn-cart"
          onClick={handleAddToCart}
          disabled={!inStock}
        >
          Add to Cart
        </button>
      </div>

      {toastVisible && (
        <Toast
          message={`${product.title.slice(0, 22)}… added to cart`}
          onClose={() => setToastVisible(false)}
        />
      )}
    </div>
  );
}

export default ProductCard;