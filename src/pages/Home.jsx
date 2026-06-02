import { Link } from "react-router-dom";

function Home() {
  return (
    <div className="page-container">
      <div className="home-hero">
        <div className="home-hero-left">
          <p className="page-label">Aapka Thilla</p>
          <h1 className="home-heading">
            Seedhi, saaf aur apni si shopping — bina drama ke.
          </h1>
          <p className="home-sub">
            Daily use products list ya neat cart items — sab ek jagah, easy browse aur{" "}
            <span style={{ color: "var(--accent)", textDecoration: "underline" }}>
              simple
            </span>{" "}
            add to cart flow ke saath.
          </p>
          <div className="home-btns">
            <Link to="/products" className="btn-primary">Products dekho</Link>
            <Link to="/cart" className="btn-ghost">Cart kholo</Link>
          </div>
          <p style={{ fontSize: "0.78rem", color: "var(--text-muted)", marginTop: "20px" }}>
            Simple layout, clear flow aur ekdam normal shopping feel.
          </p>
        </div>

        <div className="home-hero-right">
          <div className="home-feature-card">
            <p className="page-label" style={{ marginBottom: "8px" }}>Quick Tour</p>
            <h3 style={{ fontSize: "1rem", fontWeight: 600, color: "var(--text-h)", marginBottom: "6px" }}>
              Kaam ki cheezein, bina extra show ke
            </h3>
            <p style={{ fontSize: "0.82rem", color: "var(--text-muted)", marginBottom: "14px" }}>
              Clean search, fast words, aur cart update — ye sab ek page mein hota hai.
            </p>
            <Link
              to="/products"
              style={{ fontSize: "0.82rem", color: "var(--accent)", fontWeight: 500, textDecoration: "underline" }}
            >
              Easy browse · Quick add · Instant cart
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Home;
