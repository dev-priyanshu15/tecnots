import { useMemo, useState } from "react";
import ProductCard from "../components/ProductCard";
import SkeletonGrid from "../components/SkeletonGrid";
import useProducts from "../hooks/useProducts";
import useDebounce from "../hooks/useDebounce";

function Products() {
  const { products, loading, error } = useProducts();
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All Categories");
  const [sort, setSort] = useState("recommended");

  const debouncedSearch = useDebounce(search, 300);

  const categories = useMemo(
    () => ["All Categories", ...Array.from(new Set(products.map((p) => p.category)))],
    [products]
  );

  const filtered = useMemo(() => {
    return products
      .filter((p) => {
        const matchSearch = p.title.toLowerCase().includes(debouncedSearch.toLowerCase());
        const matchCat = category === "All Categories" || p.category === category;
        return matchSearch && matchCat;
      })
      .sort((a, b) => {
        if (sort === "price-asc") return a.price - b.price;
        if (sort === "price-desc") return b.price - a.price;
        if (sort === "rating") return b.rating - a.rating;
        return 0;
      });
  }, [products, debouncedSearch, category, sort]);

  if (loading) return <SkeletonGrid count={8} />;

  if (error) {
    return (
      <div className="error-state">
        <div className="error-icon">⚠</div>
        <h2>Failed to load products</h2>
        <p>{error}</p>
        <button className="btn-primary" onClick={() => window.location.reload()}>
          Try Again
        </button>
      </div>
    );
  }

  return (
    <div className="page-container">
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "28px" }}>
        <div>
          <p className="page-label">Product Listing</p>
          <h1 className="page-title">Browse and manage the catalog</h1>
        </div>
        <p style={{ fontSize: "0.82rem", color: "var(--text-muted)", maxWidth: "220px", textAlign: "right", lineHeight: "1.5", marginTop: "8px" }}>
          Search, filter, sort, and add items to cart from one view.
        </p>
      </div>

      <div className="filter-bar">
        <div>
          <label htmlFor="search-input">Search</label>
          <input
            id="search-input"
            type="text"
            placeholder="Search products by title"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <div>
          <label htmlFor="category-select">Category</label>
          <select
            id="category-select"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            {categories.map((cat) => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="sort-select">Sort</label>
          <select
            id="sort-select"
            value={sort}
            onChange={(e) => setSort(e.target.value)}
          >
            <option value="recommended">Recommended</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
            <option value="rating">Top Rated</option>
          </select>
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="empty-state">
          <h2>No products found</h2>
          <p>Try adjusting your search or filters.</p>
        </div>
      ) : (
        <div className="products-grid">
          {filtered.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}

export default Products;