import { Edit3, Plus, Trash2 } from "lucide-react";
import { useEffect, useState } from "react";
import ErrorState from "../components/ErrorState.jsx";
import LoadingState from "../components/LoadingState.jsx";
import { getApiError, productService } from "../services/api.js";

const emptyProduct = {
  name: "",
  brand: "",
  category: "",
  description: "",
  price: "",
  countInStock: "",
  image: "",
  featured: false,
  features: ""
};

export default function AdminProductsPage() {
  const [products, setProducts] = useState([]);
  const [form, setForm] = useState(emptyProduct);
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const loadProducts = async () => {
    setLoading(true);
    setError("");
    try {
      const data = await productService.list();
      setProducts(data.products);
    } catch (requestError) {
      setError(getApiError(requestError));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadProducts();
  }, []);

  const updateForm = (event) => {
    const { name, value, type, checked } = event.target;
    setForm((current) => ({
      ...current,
      [name]: type === "checkbox" ? checked : value
    }));
  };

  const startEdit = (product) => {
    setEditingId(product._id);
    setForm({
      name: product.name,
      brand: product.brand,
      category: product.category,
      description: product.description,
      price: product.price,
      countInStock: product.countInStock,
      image: product.image,
      featured: product.featured,
      features: product.features?.join(", ") || ""
    });
  };

  const resetForm = () => {
    setEditingId(null);
    setForm(emptyProduct);
  };

  const buildPayload = () => ({
    ...form,
    price: Number(form.price),
    countInStock: Number(form.countInStock),
    features: form.features
      .split(",")
      .map((feature) => feature.trim())
      .filter(Boolean)
  });

  const submit = async (event) => {
    event.preventDefault();
    setSaving(true);
    setError("");

    try {
      if (editingId) {
        await productService.update(editingId, buildPayload());
      } else {
        await productService.create(buildPayload());
      }
      resetForm();
      await loadProducts();
    } catch (requestError) {
      setError(getApiError(requestError));
    } finally {
      setSaving(false);
    }
  };

  const removeProduct = async (productId) => {
    setError("");
    try {
      await productService.remove(productId);
      await loadProducts();
    } catch (requestError) {
      setError(getApiError(requestError));
    }
  };

  return (
    <section className="stack">
      <div className="page-heading page-heading-compact">
        <div>
          <p className="eyebrow">Admin</p>
          <h1>Product management</h1>
        </div>
      </div>
      <ErrorState message={error} />

      <div className="admin-grid admin-grid-wide">
        <form className="form-panel" onSubmit={submit}>
          <h2>{editingId ? "Edit product" : "Add product"}</h2>
          <div className="form-grid">
            <label>
              Name
              <input name="name" value={form.name} onChange={updateForm} required />
            </label>
            <label>
              Brand
              <input name="brand" value={form.brand} onChange={updateForm} required />
            </label>
            <label>
              Category
              <input name="category" value={form.category} onChange={updateForm} required />
            </label>
            <label>
              Image URL
              <input name="image" value={form.image} onChange={updateForm} required />
            </label>
            <label>
              Price
              <input name="price" value={form.price} onChange={updateForm} type="number" min="0" step="0.01" required />
            </label>
            <label>
              Stock
              <input name="countInStock" value={form.countInStock} onChange={updateForm} type="number" min="0" required />
            </label>
            <label className="span-2">
              Description
              <textarea name="description" value={form.description} onChange={updateForm} rows="4" required />
            </label>
            <label className="span-2">
              Features
              <input name="features" value={form.features} onChange={updateForm} placeholder="Comma separated" />
            </label>
            <label className="checkbox-label">
              <input name="featured" type="checkbox" checked={form.featured} onChange={updateForm} />
              Featured product
            </label>
          </div>
          <div className="button-row">
            <button className="button" type="submit" disabled={saving}>
              <Plus size={18} />
              {saving ? "Saving..." : editingId ? "Update product" : "Add product"}
            </button>
            {editingId && (
              <button className="button button-muted" type="button" onClick={resetForm}>
                Cancel
              </button>
            )}
          </div>
        </form>

        <section className="panel">
          <h2>Catalog</h2>
          {loading ? (
            <LoadingState label="Loading products" />
          ) : (
            <div className="table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>Product</th>
                    <th>Category</th>
                    <th>Price</th>
                    <th>Stock</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {products.map((product) => (
                    <tr key={product._id}>
                      <td>{product.name}</td>
                      <td>{product.category}</td>
                      <td>${product.price.toFixed(2)}</td>
                      <td>{product.countInStock}</td>
                      <td>
                        <div className="table-actions">
                          <button className="icon-button" type="button" onClick={() => startEdit(product)} aria-label={`Edit ${product.name}`}>
                            <Edit3 size={17} />
                          </button>
                          <button className="icon-button" type="button" onClick={() => removeProduct(product._id)} aria-label={`Delete ${product.name}`}>
                            <Trash2 size={17} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      </div>
    </section>
  );
}
