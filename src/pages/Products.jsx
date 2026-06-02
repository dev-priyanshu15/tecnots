import { useState } from "react";
import ProductCard from "../components/ProductCard";
import useProducts from "../hooks/useProducts";

function Products() {
  const { products, loading } = useProducts();

  const [search, setSearch] = useState("");

  const filteredProducts = products.filter((p) =>
    p.title.toLowerCase().includes(search.toLowerCase())
  );

  if (loading) return <h1>Loading...</h1>;

  return (
  <div>
    <h1 className="title">
      🛒 E-Commerce Product Dashboard
    </h1>

    <input
      type="text"
      placeholder="Search Products..."
      value={search}
      onChange={(e) => setSearch(e.target.value)}
    />

    <div className="products">
      {filteredProducts.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
        />
      ))}
    </div>
  </div>
);
}

export default Products;