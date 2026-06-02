import { Link } from "react-router-dom";

function Cart({ cart, setCart }) {
  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  function updateQty(id, delta) {
    setCart((prev) =>
      prev
        .map((item) =>
          item.id === id ? { ...item, qty: item.qty + delta } : item
        )
        .filter((item) => item.qty > 0)
    );
  }

  function removeItem(id) {
    setCart((prev) => prev.filter((item) => item.id !== id));
  }

  if (cart.length === 0) {
    return (
      <div className="page-container">
        <p className="page-label">Cart</p>
        <h1 className="page-title">Your selected products</h1>

        <div className="cart-empty-box">
          <h2>Your cart is empty</h2>
          <p>Go to the products page to add items.</p>
          <Link to="/products" className="btn-primary">
            Browse products
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="page-container">
      <p className="page-label">Cart</p>
      <h1 className="page-title">Your selected products</h1>

      <div className="cart-list">
        {cart.map((item) => (
          <div key={item.id} className="cart-item">
            <div className="cart-item-img-wrap">
              <img src={item.thumbnail} alt={item.title} />
            </div>
            <div className="cart-item-info">
              <p className="cart-item-category">{item.category}</p>
              <h3 className="cart-item-title">{item.title}</h3>
              <p className="cart-item-price">${item.price}</p>
            </div>
            <div className="cart-item-actions">
              <div className="qty-control">
                <button className="qty-btn" onClick={() => updateQty(item.id, -1)}>−</button>
                <span className="qty-val">{item.qty}</span>
                <button className="qty-btn" onClick={() => updateQty(item.id, 1)}>+</button>
              </div>
              <p className="cart-item-subtotal">${(item.price * item.qty).toFixed(2)}</p>
              <button className="remove-btn" onClick={() => removeItem(item.id)}>Remove</button>
            </div>
          </div>
        ))}
      </div>

      <div className="cart-summary">
        <div className="cart-summary-row">
          <span>Subtotal ({cart.reduce((s, i) => s + i.qty, 0)} items)</span>
          <span>${total.toFixed(2)}</span>
        </div>
        <div className="cart-summary-row cart-summary-total">
          <span>Total</span>
          <span>${total.toFixed(2)}</span>
        </div>
        <button className="btn-primary" style={{ width: "100%", padding: "12px", fontSize: "0.9rem" }}>
          Checkout
        </button>
        <Link to="/products" className="btn-ghost" style={{ width: "100%", display: "block", textAlign: "center", marginTop: "10px", padding: "12px" }}>
          Continue Shopping
        </Link>
      </div>
    </div>
  );
}

export default Cart;