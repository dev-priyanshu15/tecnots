function ProductCard({ product }) {
  return (
    <div className="card">
      <img
        src={product.thumbnail}
        alt={product.title}
      />

      <h3>{product.title}</h3>

      <p className="price">
        ₹ {product.price}
      </p>

      <p className="rating">
        ⭐ {product.rating}
      </p>

      <p
        className={
          product.stock > 0
            ? "stock"
            : "out-stock"
        }
      >
        {product.stock > 0
          ? "✅ In Stock"
          : "❌ Out of Stock"}
      </p>

      <button>Add To Cart</button>
    </div>
  );
}

export default ProductCard;