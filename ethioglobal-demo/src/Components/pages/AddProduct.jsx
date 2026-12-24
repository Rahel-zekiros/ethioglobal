
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./AddProduct.css";

function AddProduct() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    category: "",
    price: "",
    image: "",
  });

  const [message, setMessage] = useState("");

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previousData) => ({
      ...previousData,
      [name]: value,
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const savedArtisan = JSON.parse(
      localStorage.getItem("ethioGlobalArtisan") || "{}"
    );

    if (!savedArtisan.email) {
      setMessage("Please save your artisan profile first.");
      return;
    }

    const savedProducts = JSON.parse(
      localStorage.getItem("ethioGlobalProducts") || "[]"
    );

    const newProduct = {
      id: Date.now(),
      name: formData.name.trim(),
      category: formData.category.trim(),
      price: `$${Number(formData.price).toFixed(2)}`,
      image: formData.image.trim(),
      artisanEmail: savedArtisan.email.toLowerCase().trim(),
    };

    const updatedProducts = [
      ...savedProducts,
      newProduct,
    ];

    localStorage.setItem(
      "ethioGlobalProducts",
      JSON.stringify(updatedProducts)
    );

    setMessage("Your product has been added successfully!");

    setFormData({
      name: "",
      category: "",
      price: "",
      image: "",
    });

    setTimeout(() => {
      navigate("/artisan-products");
    }, 1000);
  };

  return (
    <main className="add-product-page">
      <div className="add-product-header">
        <p className="eyebrow">ARTISAN WORKSPACE</p>
        <h1>Add New Product</h1>
        <p>Showcase your handmade Ethiopian products to the world.</p>
      </div>

      <section className="add-product-card">
        <h2>Product Information</h2>
        <p>Enter the details of your handmade product.</p>

        {message && (
          <div className="add-product-message">
            {message}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="add-product-form-grid">

            <div className="add-product-group">
              <label>Product Name</label>
              <input
                type="text"
                name="name"
                placeholder="e.g. Handmade Ethiopian Basket"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>

            <div className="add-product-group">
              <label>Category</label>
              <input
                type="text"
                name="category"
                placeholder="e.g. Traditional Weaving"
                value={formData.category}
                onChange={handleChange}
                required
              />
            </div>

            <div className="add-product-group">
              <label>Price ($)</label>
              <input
                type="number"
                name="price"
                placeholder="Enter product price"
                min="0.01"
                step="0.01"
                value={formData.price}
                onChange={handleChange}
                required
              />
            </div>

            <div className="add-product-group">
              <label>Product Image URL</label>
              <input
                type="url"
                name="image"
                placeholder="Paste product image URL"
                value={formData.image}
                onChange={handleChange}
                required
              />
            </div>

          </div>

          <button type="submit" className="add-product-btn">
            Add Product
          </button>
        </form>
      </section>
    </main>
  );
}

export default AddProduct;
