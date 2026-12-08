import {useEffect, useState} from "react";
import ProductCard from "../components/ProductCard";
import Loader from "../components/Loader";
import CategoryFilter from "../components/CategoryFilter";

function Products() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");

  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then((response) => {
        if (!response.ok) {
          throw new Error("Failed to fetch products.");
        }
        return response.json();
      })
      .then((data) => {
        setProducts(data);
        setLoading(false);
      })
      .catch((fetchError) => {
        setError(fetchError.message);
        setLoading(false);
      });
  }, []);

  const categories = ["all", ...new Set(products.map((product) => product.category))];
  const normalizedSearch = search.trim().toLowerCase();
  const filteredProducts = products.filter((product) =>
    product.title.toLowerCase().includes(normalizedSearch) &&
    (category === "all" || product.category === category)
  );

  return (
    <section>
      <h2 className="header-products">Products</h2>
      <input
        className="search"
        type="search"
        aria-label="Search products"
        placeholder="Search products..."
        value={search}
        onChange={(event) => setSearch(event.target.value)}
      />
      <CategoryFilter categories={categories} selected={category} onSelect={setCategory} />
      {loading ? (
        <Loader message="Loading products..." />
      ) : error ? (
        <p className="error" role="alert">{error}</p>
      ) : filteredProducts.length === 0 ? (
        <p>No products match your search.</p>
      ) : (
        <div className="grid">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </section>
  );
}

export default Products;