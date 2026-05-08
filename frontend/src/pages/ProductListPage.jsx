import { Search, SlidersHorizontal } from "lucide-react";
import { useEffect, useState } from "react";
import EmptyState from "../components/EmptyState.jsx";
import ErrorState from "../components/ErrorState.jsx";
import LoadingState from "../components/LoadingState.jsx";
import ProductCard from "../components/ProductCard.jsx";
import { getApiError, productService } from "../services/api.js";

const initialFilters = {
  search: "",
  category: "",
  sort: "newest",
  minPrice: "",
  maxPrice: ""
};

export default function ProductListPage() {
  const [filters, setFilters] = useState(initialFilters);
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const timeout = setTimeout(async () => {
      setLoading(true);
      setError("");

      try {
        const data = await productService.list(
          Object.fromEntries(Object.entries(filters).filter(([, value]) => value !== ""))
        );
        setProducts(data.products);
        setCategories(data.categories);
      } catch (requestError) {
        setError(getApiError(requestError));
      } finally {
        setLoading(false);
      }
    }, 250);

    return () => clearTimeout(timeout);
  }, [filters]);

  const updateFilter = (event) => {
    setFilters((current) => ({
      ...current,
      [event.target.name]: event.target.value
    }));
  };

  return (
    <section className="stack">
      <div className="page-heading">
        <div>
          <p className="eyebrow">Storefront</p>
          <h1>Products that feel ready for a real checkout flow.</h1>
        </div>
        <p>
          Browse seeded products, filter the catalog, add items to cart, and place local test orders
          without payment keys.
        </p>
      </div>

      <div className="filter-bar">
        <label className="input-with-icon">
          <Search size={18} />
          <input
            name="search"
            value={filters.search}
            onChange={updateFilter}
            placeholder="Search products"
            type="search"
          />
        </label>
        <select name="category" value={filters.category} onChange={updateFilter}>
          <option value="">All categories</option>
          {categories.map((category) => (
            <option value={category} key={category}>
              {category}
            </option>
          ))}
        </select>
        <select name="sort" value={filters.sort} onChange={updateFilter}>
          <option value="newest">Newest</option>
          <option value="price-asc">Price: low to high</option>
          <option value="price-desc">Price: high to low</option>
          <option value="rating">Top rated</option>
        </select>
        <input name="minPrice" value={filters.minPrice} onChange={updateFilter} placeholder="Min $" type="number" min="0" />
        <input name="maxPrice" value={filters.maxPrice} onChange={updateFilter} placeholder="Max $" type="number" min="0" />
        <button type="button" className="button button-muted" onClick={() => setFilters(initialFilters)}>
          <SlidersHorizontal size={18} />
          Reset
        </button>
      </div>

      <ErrorState message={error} />

      {loading ? (
        <LoadingState label="Loading products" />
      ) : products.length === 0 ? (
        <EmptyState title="No products found" text="Try removing a filter or search term." />
      ) : (
        <div className="product-grid">
          {products.map((product) => (
            <ProductCard product={product} key={product._id} />
          ))}
        </div>
      )}
    </section>
  );
}
