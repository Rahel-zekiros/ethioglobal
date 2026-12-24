
import { useState } from "react";
import productsData from "../data/products";
import "./ManageProducts.css";

const initialFormData = {
  name: "",
  category: "",
  price: "",
  image: "",
  description: "",
  material: "",
  origin: "Ethiopia",
  size: "",
  availability: "In Stock",
};

function ManageProducts() {
  const [products, setProducts] = useState(() => {
    const savedProducts = localStorage.getItem("ethioGlobalProducts");

    try {
      return savedProducts
        ? JSON.parse(savedProducts)
        : productsData;
    } catch (error) {
      console.error("Could not load products:", error);
      return productsData;
    }
  });

  const [formData, setFormData] = useState(initialFormData);
  const [editingId, setEditingId] = useState(null);

  // Format product price
  const formatPrice = (price) => {
    const numericPrice = Number(
      String(price).replace(/[$,]/g, "")
    );

    return `$${numericPrice.toFixed(2)}`;
  };

  // Save products to Local Storage
  const saveProducts = (updatedProducts) => {
    setProducts(updatedProducts);

    localStorage.setItem(
      "ethioGlobalProducts",
      JSON.stringify(updatedProducts)
    );
  };

  // Handle form input
  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previousData) => ({
      ...previousData,
      [name]: value,
    }));
  };

  // Reset form
  const resetForm = () => {
    setFormData({ ...initialFormData });
    setEditingId(null);
  };

  // Add or Update Product
  const handleSubmit = (event) => {
    event.preventDefault();

    const numericPrice = Number(formData.price);

    if (
      !formData.name.trim() ||
      !formData.category.trim() ||
      !formData.image.trim() ||
      !formData.description.trim() ||
      !formData.material.trim() ||
      !formData.origin.trim() ||
      !formData.size.trim() ||
      !Number.isFinite(numericPrice) ||
      numericPrice <= 0
    ) {
      alert("Please complete all product information correctly.");
      return;
    }

    const product = {
      id: editingId !== null ? editingId : Date.now(),
      name: formData.name.trim(),
      category: formData.category.trim(),
      price: formatPrice(numericPrice),
      image: formData.image.trim(),
      description: formData.description.trim(),
      material: formData.material.trim(),
      origin: formData.origin.trim(),
      size: formData.size.trim(),
      availability: formData.availability,
    };

    let updatedProducts;

    if (editingId !== null) {
      updatedProducts = products.map((item) =>
        item.id === editingId ? product : item
      );
    } else {
      updatedProducts = [...products, product];
    }

    saveProducts(updatedProducts);
    resetForm();
  };

  // Edit Product
  const handleEdit = (product) => {
    setEditingId(product.id);

    setFormData({
      name: product.name || "",
      category: product.category || "",
      price: String(product.price || "").replace(/[$,]/g, ""),
      image: product.image || "",
      description: product.description || "",
      material: product.material || "",
      origin: product.origin || "Ethiopia",
      size: product.size || "",
      availability: product.availability || "In Stock",
    });

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  // Delete Product
  const handleDelete = (productId) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this product?"
    );

    if (!confirmDelete) return;

    const updatedProducts = products.filter(
      (item) => item.id !== productId
    );

    saveProducts(updatedProducts);

    if (editingId === productId) {
      resetForm();
    }
  };

  // Cancel Edit
  const handleCancel = () => {
    resetForm();
  };

  return (
    <main className="manage-products-page">
      <div className="manage-products-container">
        <p className="eyebrow">ETHIOGLOBAL ADMIN</p>

        <h1>Manage Products</h1>

        <p className="manage-products-description">
          Add, edit, and manage marketplace products.
        </p>

        {/* Add or Edit Product Form */}
        <section className="product-form-card">
          <h2>
            {editingId !== null
              ? "Edit Product"
              : "Add New Product"}
          </h2>

          <form onSubmit={handleSubmit}>
            <div className="product-form-grid">
              <div className="product-form-group">
                <label>Product Name</label>
                <input
                  type="text"
                  name="name"
                  placeholder="Enter product name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="product-form-group">
                <label>Category</label>
                <input
                  type="text"
                  name="category"
                  placeholder="Enter category"
                  value={formData.category}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="product-form-group">
                <label>Price ($)</label>
                <input
                  type="number"
                  name="price"
                  placeholder="Enter price"
                  min="0.01"
                  step="0.01"
                  value={formData.price}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="product-form-group">
                <label>Product Image URL</label>
                <input
                  type="text"
                  name="image"
                  placeholder="Paste image URL or /images/photo.jpg"
                  value={formData.image}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="product-form-group full-width">
                <label>Product Description</label>
                <textarea
                  name="description"
                  placeholder="Describe your handmade product..."
                  value={formData.description}
                  onChange={handleChange}
                  rows="4"
                  required
                />
              </div>

              <div className="product-form-group">
                <label>Material</label>
                <input
                  type="text"
                  name="material"
                  placeholder="e.g. Natural Grass and Palm Leaves"
                  value={formData.material}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="product-form-group">
                <label>Product Origin</label>
                <input
                  type="text"
                  name="origin"
                  placeholder="e.g. Ethiopia"
                  value={formData.origin}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="product-form-group">
                <label>Product Size</label>
                <input
                  type="text"
                  name="size"
                  placeholder="e.g. Small, Medium, Large"
                  value={formData.size}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="product-form-group">
                <label>Availability</label>
                <select
                  name="availability"
                  value={formData.availability}
                  onChange={handleChange}
                  required
                >
                  <option value="In Stock">In Stock</option>
                  <option value="Out of Stock">Out of Stock</option>
                </select>
              </div>
            </div>

            <div className="product-form-actions">
              <button
                type="submit"
                className="save-product-btn"
              >
                {editingId !== null
                  ? "Update Product"
                  : "Add Product"}
              </button>

              {editingId !== null && (
                <button
                  type="button"
                  className="cancel-edit-btn"
                  onClick={handleCancel}
                >
                  Cancel
                </button>
              )}
            </div>
          </form>
        </section>

        {/* Product List */}
        <section className="admin-products-section">
          <h2>All Products ({products.length})</h2>

          {products.length === 0 ? (
            <p>No products available.</p>
          ) : (
            <div className="admin-products-grid">
              {products.map((product) => (
                <article
                  className="admin-product-card"
                  key={product.id}
                >
                  <img
                    src={product.image}
                    alt={product.name}
                  />

                  <div className="admin-product-info">
                    <p>{product.category}</p>

                    <h3>{product.name}</h3>

                    <strong>
                      {formatPrice(product.price)}
                    </strong>

                    {/* Availability Status */}
                    <span
                      className={`admin-product-status ${
                        product.availability === "Out of Stock"
                          ? "out-of-stock"
                          : "in-stock"
                      }`}
                    >
                      {product.availability || "In Stock"}
                    </span>

                    {/* Product Description */}
                    <p className="admin-product-description">
                      {product.description ||
                        "No product description available."}
                    </p>

                    <div className="admin-product-actions">
                      <button
                        type="button"
                        className="edit-product-btn"
                        onClick={() => handleEdit(product)}
                      >
                        Edit
                      </button>

                      <button
                        type="button"
                        className="delete-product-btn"
                        onClick={() => handleDelete(product.id)}
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>
      </div>
    </main>
  );
}

export default ManageProducts;
