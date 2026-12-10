import React, { useEffect, useState } from "react";
import API from "../../API/axios";

import {
  FiPlus,
  FiPackage,
  FiEdit2,
  FiTrash2,
  FiX,
  FiImage,
  FiSearch,
  FiRefreshCw,
} from "react-icons/fi";

import Loader from "../../components/user/Loader";

const initialForm = {
  name: "",
  description: "",
  category: "Coffee Beans",
  price: "",
  oldPrice: "",
  stock: "",
};

const categories = ["All", "Coffee Beans", "Coffee Machines", "Accessories"];

const AdminProducts = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);

  const [formData, setFormData] = useState(initialForm);
  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState("");

  const [activeCategory, setActiveCategory] = useState("All");
  const [searchTerm, setSearchTerm] = useState("");

  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  // Fetch all products
  const fetchProducts = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await API.get("/products?admin=true");

      const data = response.data;

      setProducts(Array.isArray(data) ? data : data.products || []);
    } catch (err) {
      console.error("Fetch products error:", err);

      setError(
        err.response?.data?.message ||
          "Unable to load products. Please try again.",
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  // Clean up temporary image preview URLs
  useEffect(() => {
    return () => {
      if (imagePreview?.startsWith("blob:")) {
        URL.revokeObjectURL(imagePreview);
      }
    };
  }, [imagePreview]);

  // Handle normal input changes
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Handle image selection
  const handleImageChange = (e) => {
    const file = e.target.files?.[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setError("Please select a valid image.");
      e.target.value = "";
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setError("Image size must be less than 5MB.");
      e.target.value = "";
      return;
    }

    setError("");
    setImageFile(file);
    setImagePreview(URL.createObjectURL(file));
  };

  // Reset form
  const resetForm = () => {
    setFormData(initialForm);
    setImageFile(null);
    setImagePreview("");
    setEditingId(null);
    setShowForm(false);
    setError("");
  };

  // Open add product form
  const openAddForm = () => {
    resetForm();
    setMessage("");
    setShowForm(true);
  };

  // Open edit product form
  const handleEdit = (product) => {
    setFormData({
      name: product.name || "",
      description: product.description || "",
      category: product.category || "Coffee Beans",
      price: product.price ?? "",
      oldPrice: product.oldPrice ?? "",
      stock: product.stock ?? "",
    });

    setImageFile(null);
    setImagePreview(product.image || "");
    setEditingId(product._id);
    setShowForm(true);

    setError("");
    setMessage("");
  };

  // Submit product
  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");
    setMessage("");

    if (
      !formData.name.trim() ||
      !formData.description.trim() ||
      !formData.category ||
      formData.price === "" ||
      formData.stock === ""
    ) {
      setError("Please fill in all required fields.");
      return;
    }

    if (Number(formData.price) < 0 || Number(formData.stock) < 0) {
      setError("Price and stock cannot be negative.");
      return;
    }

    if (formData.oldPrice !== "" && Number(formData.oldPrice) < 0) {
      setError("Old price cannot be negative.");
      return;
    }

    if (!editingId && !imageFile) {
      setError("Please select a product image.");
      return;
    }

    try {
      setSaving(true);

      const productData = new FormData();

      productData.append("name", formData.name.trim());
      productData.append("description", formData.description.trim());
      productData.append("category", formData.category);
      productData.append("price", formData.price);
      productData.append(
        "oldPrice",
        formData.oldPrice === "" ? "" : formData.oldPrice,
      );
      productData.append("stock", formData.stock);
      productData.append("isActive", "true");

      // Add image only when a new image is selected
      if (imageFile) {
        productData.append("image", imageFile);
      }

      if (editingId) {
        await API.put(`/products/${editingId}`, productData);

        setMessage("Product updated successfully!");
      } else {
        await API.post("/products", productData);

        setMessage("Product added successfully!");
      }

      resetForm();
      await fetchProducts();
    } catch (err) {
      console.error("Save product error:", err);

      setError(
        err.response?.data?.message ||
          "Something went wrong. Please try again.",
      );
    } finally {
      setSaving(false);
    }
  };

  // Delete product
  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this product?",
    );

    if (!confirmDelete) return;

    try {
      setError("");
      setMessage("");

      await API.delete(`/products/${id}`);

      setMessage("Product deleted successfully!");

      await fetchProducts();
    } catch (err) {
      console.error("Delete product error:", err);

      setError(err.response?.data?.message || "Unable to delete product.");
    }
  };

  // Filter products
  const filteredProducts = products.filter((product) => {
    const matchesCategory =
      activeCategory === "All" || product.category === activeCategory;

    const matchesSearch = product.name
      ?.toLowerCase()
      .includes(searchTerm.toLowerCase());

    return matchesCategory && matchesSearch;
  });

  // Loading screen
  if (loading) {
    return <Loader message="Loading products..." />;
  }

  return (
    <div className="min-h-screen bg-gray-50 p-4 sm:p-6 lg:p-8">
      {/* Page Header */}
      <div className="mb-7 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-800 sm:text-3xl">
            Products Management
          </h1>

          <p className="mt-1 text-sm text-gray-500">
            Manage your BrewBeans store products.
          </p>
        </div>

        <div className="flex gap-2">
          <button
            onClick={fetchProducts}
            className="flex items-center justify-center gap-2 rounded-lg border border-gray-300 bg-white px-4 py-3 text-sm font-medium text-gray-700 transition hover:bg-gray-100"
          >
            <FiRefreshCw />
            Refresh
          </button>

          <button
            onClick={openAddForm}
            className="flex items-center justify-center gap-2 rounded-lg bg-[#8B572A] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#70421f]"
          >
            <FiPlus size={18} />
            Add Product
          </button>
        </div>
      </div>

      {/* Success Message */}
      {message && (
        <div className="mb-5 flex items-center justify-between rounded-lg border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-700">
          {message}

          <button onClick={() => setMessage("")}>
            <FiX />
          </button>
        </div>
      )}

      {/* Error Message */}
      {error && (
        <div className="mb-5 flex items-center justify-between rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">
          {error}

          <button onClick={() => setError("")}>
            <FiX />
          </button>
        </div>
      )}

      {/* Summary Cards */}
      <div className="mb-7 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <div className="rounded-xl border border-gray-100 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">Total Products</p>

              <h2 className="mt-2 text-2xl font-bold text-gray-800">
                {products.length}
              </h2>
            </div>

            <div className="rounded-lg bg-orange-100 p-3 text-orange-700">
              <FiPackage size={23} />
            </div>
          </div>
        </div>

        <div className="rounded-xl border border-gray-100 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">Coffee Beans</p>

              <h2 className="mt-2 text-2xl font-bold text-gray-800">
                {products.filter((p) => p.category === "Coffee Beans").length}
              </h2>
            </div>

            <div className="rounded-lg bg-amber-100 p-3 text-amber-700">
              <FiPackage size={23} />
            </div>
          </div>
        </div>

        <div className="rounded-xl border border-gray-100 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">Coffee Machines</p>

              <h2 className="mt-2 text-2xl font-bold text-gray-800">
                {
                  products.filter((p) => p.category === "Coffee Machines")
                    .length
                }
              </h2>
            </div>

            <div className="rounded-lg bg-blue-100 p-3 text-blue-700">
              <FiPackage size={23} />
            </div>
          </div>
        </div>

        <div className="rounded-xl border border-gray-100 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">Low Stock</p>

              <h2 className="mt-2 text-2xl font-bold text-gray-800">
                {products.filter((p) => Number(p.stock) <= 5).length}
              </h2>
            </div>

            <div className="rounded-lg bg-red-100 p-3 text-red-600">
              <FiPackage size={23} />
            </div>
          </div>
        </div>
      </div>

      {/* Search and Filters */}
      <div className="mb-6 rounded-xl border border-gray-100 bg-white p-4 shadow-sm">
        <div className="mb-4 flex items-center gap-2 rounded-lg border border-gray-200 px-3 py-3">
          <FiSearch className="text-gray-400" />

          <input
            type="text"
            placeholder="Search products..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-transparent text-sm outline-none"
          />
        </div>

        <div className="flex flex-wrap gap-2">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`rounded-lg px-4 py-2 text-sm font-medium transition ${
                activeCategory === category
                  ? "bg-[#8B572A] text-white"
                  : "bg-gray-100 text-gray-600 hover:bg-gray-200"
              }`}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      {/* Add / Edit Product Form */}
      {showForm && (
        <div className="mb-7 rounded-xl border border-gray-100 bg-white p-5 shadow-sm sm:p-7">
          <div className="mb-6 flex items-center justify-between">
            <h2 className="text-xl font-bold text-gray-800">
              {editingId ? "Edit Product" : "Add New Product"}
            </h2>

            <button
              onClick={resetForm}
              className="rounded-lg bg-gray-100 p-2 text-gray-600 hover:bg-gray-200"
            >
              <FiX size={20} />
            </button>
          </div>

          <form onSubmit={handleSubmit}>
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
              {/* Product Name */}
              <div>
                <label className="mb-2 block text-sm font-medium text-gray-700">
                  Product Name *
                </label>

                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Enter product name"
                  className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm outline-none focus:border-[#8B572A]"
                  required
                />
              </div>

              {/* Category */}
              <div>
                <label className="mb-2 block text-sm font-medium text-gray-700">
                  Category *
                </label>

                <select
                  name="category"
                  value={formData.category}
                  onChange={handleChange}
                  className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-sm outline-none focus:border-[#8B572A]"
                  required
                >
                  {categories
                    .filter((category) => category !== "All")
                    .map((category) => (
                      <option key={category} value={category}>
                        {category}
                      </option>
                    ))}
                </select>
              </div>

              {/* Price */}
              <div>
                <label className="mb-2 block text-sm font-medium text-gray-700">
                  Price (PKR) *
                </label>

                <input
                  type="number"
                  name="price"
                  value={formData.price}
                  onChange={handleChange}
                  min="0"
                  placeholder="Enter price"
                  className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm outline-none focus:border-[#8B572A]"
                  required
                />
              </div>

              {/* Old Price */}
              <div>
                <label className="mb-2 block text-sm font-medium text-gray-700">
                  Old Price (PKR)
                </label>

                <input
                  type="number"
                  name="oldPrice"
                  value={formData.oldPrice}
                  onChange={handleChange}
                  min="0"
                  placeholder="Enter old price"
                  className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm outline-none focus:border-[#8B572A]"
                />
              </div>

              {/* Stock */}
              <div>
                <label className="mb-2 block text-sm font-medium text-gray-700">
                  Stock Quantity *
                </label>

                <input
                  type="number"
                  name="stock"
                  value={formData.stock}
                  onChange={handleChange}
                  min="0"
                  placeholder="Enter stock quantity"
                  className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm outline-none focus:border-[#8B572A]"
                  required
                />
              </div>

              {/* Image Upload */}
              <div>
                <label className="mb-2 block text-sm font-medium text-gray-700">
                  Product Image {!editingId && "*"}
                </label>

                <label className="flex cursor-pointer items-center justify-center gap-2 rounded-lg border-2 border-dashed border-gray-300 px-4 py-3 text-sm text-gray-600 transition hover:border-[#8B572A] hover:bg-orange-50">
                  <FiImage size={20} />

                  {imageFile ? imageFile.name : "Choose Product Image"}

                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleImageChange}
                    className="hidden"
                  />
                </label>

                <p className="mt-1 text-xs text-gray-400">
                  Maximum image size: 5MB
                </p>
              </div>

              {/* Description */}
              <div className="md:col-span-2">
                <label className="mb-2 block text-sm font-medium text-gray-700">
                  Product Description *
                </label>

                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  rows="4"
                  placeholder="Enter product description"
                  className="w-full resize-none rounded-lg border border-gray-300 px-4 py-3 text-sm outline-none focus:border-[#8B572A]"
                  required
                />
              </div>

              {/* Image Preview */}
              {imagePreview && (
                <div className="md:col-span-2">
                  <p className="mb-2 text-sm font-medium text-gray-700">
                    Image Preview
                  </p>

                  <div className="relative h-40 w-40 overflow-hidden rounded-xl border border-gray-200">
                    <img
                      src={imagePreview}
                      alt="Product preview"
                      className="h-full w-full object-cover"
                    />
                  </div>
                </div>
              )}
            </div>

            {/* Form Buttons */}
            <div className="mt-7 flex flex-wrap gap-3">
              <button
                type="submit"
                disabled={saving}
                className="flex items-center justify-center gap-2 rounded-lg bg-[#8B572A] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#70421f] disabled:cursor-not-allowed disabled:opacity-60"
              >
                {saving
                  ? "Saving..."
                  : editingId
                    ? "Update Product"
                    : "Add Product"}
              </button>

              <button
                type="button"
                onClick={resetForm}
                disabled={saving}
                className="rounded-lg border border-gray-300 px-6 py-3 text-sm font-semibold text-gray-600 transition hover:bg-gray-100"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Products List */}
      <div className="overflow-hidden rounded-xl border border-gray-100 bg-white shadow-sm">
        <div className="flex flex-col justify-between gap-2 border-b border-gray-100 p-5 sm:flex-row sm:items-center">
          <h2 className="text-lg font-bold text-gray-800">All Products</h2>

          <p className="text-sm text-gray-500">
            Showing {filteredProducts.length} of {products.length} products
          </p>
        </div>

        {filteredProducts.length === 0 ? (
          <div className="px-5 py-16 text-center">
            <FiPackage size={45} className="mx-auto mb-3 text-gray-300" />

            <h3 className="text-lg font-semibold text-gray-700">
              No Products Found
            </h3>

            <p className="mt-1 text-sm text-gray-500">
              Try another search or add a new product.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-5 p-5 sm:grid-cols-2 xl:grid-cols-3">
            {filteredProducts.map((product) => (
              <div
                key={product._id}
                className="overflow-hidden rounded-xl border border-gray-200 transition hover:shadow-md"
              >
                {/* Product Image */}
                <div className="relative h-52 bg-gray-100">
                  <img
                    src={
                      product.image ||
                      "https://placehold.co/600x400?text=BrewBeans"
                    }
                    alt={product.name}
                    className="h-full w-full object-cover"
                  />

                  <span className="absolute left-3 top-3 rounded-full bg-white px-3 py-1 text-xs font-semibold text-[#8B572A] shadow">
                    {product.category}
                  </span>
                </div>

                {/* Product Details */}
                <div className="p-4">
                  <h3 className="truncate text-lg font-bold text-gray-800">
                    {product.name}
                  </h3>

                  <p className="mt-1 line-clamp-2 min-h-10 text-sm text-gray-500">
                    {product.description}
                  </p>

                  <div className="mt-4 flex items-center justify-between">
                    <div>
                      <p className="text-lg font-bold text-[#8B572A]">
                        PKR {Number(product.price).toLocaleString()}
                      </p>

                      {product.oldPrice && (
                        <p className="text-xs text-gray-400 line-through">
                          PKR {Number(product.oldPrice).toLocaleString()}
                        </p>
                      )}
                    </div>

                    <span
                      className={`rounded-full px-3 py-1 text-xs font-semibold ${
                        Number(product.stock) <= 5
                          ? "bg-red-100 text-red-600"
                          : "bg-green-100 text-green-700"
                      }`}
                    >
                      Stock: {product.stock}
                    </span>
                  </div>

                  {/* Actions */}
                  <div className="mt-5 flex gap-2 border-t border-gray-100 pt-4">
                    <button
                      onClick={() => handleEdit(product)}
                      className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-blue-50 px-3 py-2.5 text-sm font-semibold text-blue-600 transition hover:bg-blue-100"
                    >
                      <FiEdit2 />
                      Edit
                    </button>

                    <button
                      onClick={() => handleDelete(product._id)}
                      className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-red-50 px-3 py-2.5 text-sm font-semibold text-red-600 transition hover:bg-red-100"
                    >
                      <FiTrash2 />
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminProducts;
