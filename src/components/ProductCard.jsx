function ProductCard({ product, onAddToCart }) {
  const inStock = product.stock > 0;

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
          onClick={() => onAddToCart && onAddToCart(product)}
          disabled={!inStock}
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
}

export default ProductCard;