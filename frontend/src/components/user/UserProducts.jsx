import React, { useEffect, useState } from "react";
import API from "../../API/axios";
import { Link } from "react-router-dom";

const categories = ["All", "Coffee Beans", "Coffee Machines", "Accessories"];

const UserProducts = () => {
  const [products, setProducts] = useState([]);
  const [category, setCategory] = useState("All");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        setError("");

        const params = category === "All" ? {} : { category };

        // FIXED API ENDPOINT
        const response = await API.get("/api/products", {
          params,
        });

        const data = response.data;

        const productList = Array.isArray(data) ? data : data.products || [];

        setProducts(productList);
      } catch (err) {
        console.error("Products fetch error:", err);

        setError(
          err.response?.data?.message ||
            "Unable to load products. Please try again.",
        );
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, [category]);

  return (
    <section className="min-h-screen bg-white px-3 py-8 sm:px-6 lg:px-10">
      <div className="mx-auto max-w-375">
        {/* Heading */}
        <div className="mb-7 text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-orange-700">
            BrewBeans Collection
          </p>

          <h1 className="mt-2 text-2xl font-bold text-gray-900 sm:text-3xl">
            Our Products
          </h1>

          <p className="mt-2 text-sm text-gray-500">
            Discover your perfect coffee experience.
          </p>
        </div>

        {/* Category Filters */}
        <div className="mb-7 flex flex-wrap justify-center gap-2">
          {categories.map((item) => (
            <button
              key={item}
              onClick={() => setCategory(item)}
              className={`rounded-full px-4 py-2 text-xs font-semibold transition sm:text-sm ${
                category === item
                  ? "bg-orange-800 text-white"
                  : "border border-orange-200 text-gray-700 hover:bg-orange-50"
              }`}
            >
              {item}
            </button>
          ))}
        </div>

        {/* Loading / Error / Products */}
        {loading ? (
          <p className="py-16 text-center text-gray-500">Loading products...</p>
        ) : error ? (
          <p className="py-16 text-center text-red-600">{error}</p>
        ) : products.length === 0 ? (
          <p className="py-16 text-center text-gray-500">
            No products available in this category yet.
          </p>
        ) : (
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-5 xl:grid-cols-7 2xl:grid-cols-8">
            {products.map((product) => (
              <article
                key={product._id}
                className="group overflow-hidden rounded-xl border border-gray-100 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg"
              >
                {/* Product Image */}
                <div className="overflow-hidden bg-gray-50">
                  <img
                    src={
                      product.image ||
                      "https://placehold.co/600x400?text=BrewBeans"
                    }
                    alt={product.name}
                    onError={(e) => {
                      e.currentTarget.onerror = null;
                      e.currentTarget.src =
                        "https://placehold.co/600x400?text=BrewBeans";
                    }}
                    className="h-28 w-full object-cover transition duration-500 group-hover:scale-105 sm:h-36 lg:h-32"
                  />
                </div>

                {/* Product Details */}
                <div className="p-3">
                  <p className="text-[10px] font-semibold uppercase tracking-wide text-orange-700">
                    {product.category}
                  </p>

                  <h2 className="mt-1 line-clamp-1 text-sm font-bold text-gray-900 sm:text-base">
                    {product.name}
                  </h2>

                  <p className="mt-1 line-clamp-2 min-h-8 text-xs leading-relaxed text-gray-500">
                    {product.description}
                  </p>

                  {/* Price */}
                  <div className="mt-3 flex flex-wrap items-center gap-2">
                    <span className="text-sm font-bold text-orange-800 sm:text-base">
                      PKR {Number(product.price || 0).toLocaleString()}
                    </span>

                    {product.oldPrice != null && (
                      <span className="text-xs text-gray-400 line-through">
                        PKR {Number(product.oldPrice).toLocaleString()}
                      </span>
                    )}
                  </div>

                  {/* Buy Now */}
                  {Number(product.stock) > 0 ? (
                    <Link
                      to="/checkout"
                      state={{
                        product,
                        quantity: 1,
                      }}
                      className="mt-3 block w-full rounded-lg bg-orange-800 px-3 py-2 text-center text-xs font-semibold text-white transition hover:bg-orange-900 sm:text-sm"
                    >
                      Buy Now
                    </Link>
                  ) : (
                    <button
                      type="button"
                      disabled
                      className="mt-3 w-full cursor-not-allowed rounded-lg bg-gray-200 px-3 py-2 text-xs font-semibold text-gray-500 sm:text-sm"
                    >
                      Out of Stock
                    </button>
                  )}
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default UserProducts;
