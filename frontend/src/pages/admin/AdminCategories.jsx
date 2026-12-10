import React from "react";
import { FiCoffee, FiPackage, FiPlus, FiEdit2, FiTrash2 } from "react-icons/fi";

const categories = [
  {
    name: "Coffee Beans",
    description: "Freshly roasted coffee beans",
    icon: FiCoffee,
    color: "bg-amber-100 text-amber-800",
  },
  {
    name: "Coffee Machines",
    description: "Coffee makers and brewing machines",
    icon: FiPackage,
    color: "bg-orange-100 text-orange-800",
  },
  {
    name: "Accessories",
    description: "Coffee tools and accessories",
    icon: FiPackage,
    color: "bg-yellow-100 text-yellow-800",
  },
];

const AdminCategories = () => {
  return (
    <div className="min-h-screen bg-gray-50 p-4 sm:p-6 lg:p-8">
      {/* Header */}
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Categories</h1>
          <p className="mt-1 text-sm text-gray-500">
            Organize and manage your BrewBeans product categories.
          </p>
        </div>

        <button
          onClick={() =>
            alert("Next step: connect Add Category to the backend.")
          }
          className="flex items-center justify-center gap-2 rounded-xl bg-orange-800 px-5 py-3 font-semibold text-white transition hover:bg-orange-900"
        >
          <FiPlus />
          Add Category
        </button>
      </div>

      {/* Summary */}
      <div className="mb-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
          <p className="text-sm text-gray-500">Total Categories</p>
          <h2 className="mt-2 text-3xl font-bold text-gray-900">
            {categories.length}
          </h2>
          <p className="mt-2 text-sm text-orange-700">Product categories</p>
        </div>

        <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
          <p className="text-sm text-gray-500">Category Status</p>
          <h2 className="mt-2 text-3xl font-bold text-gray-900">Active</h2>
          <p className="mt-2 text-sm text-green-600">
            Ready to organize products
          </p>
        </div>

        <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
          <p className="text-sm text-gray-500">Store</p>
          <h2 className="mt-2 text-3xl font-bold text-gray-900">BrewBeans</h2>
          <p className="mt-2 text-sm text-gray-500">E-commerce management</p>
        </div>
      </div>

      {/* Categories */}
      <div className="mb-5">
        <h2 className="text-lg font-bold text-gray-900">All Categories</h2>
        <p className="mt-1 text-sm text-gray-500">
          Manage the categories used to organize your products.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
        {categories.map((category) => {
          const Icon = category.icon;

          return (
            <div
              key={category.name}
              className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
            >
              <div className="flex items-start justify-between">
                <div
                  className={`flex h-14 w-14 items-center justify-center rounded-2xl ${category.color}`}
                >
                  <Icon size={26} />
                </div>

                <span className="rounded-full bg-green-50 px-3 py-1 text-xs font-semibold text-green-700">
                  Active
                </span>
              </div>

              <h3 className="mt-5 text-lg font-bold text-gray-900">
                {category.name}
              </h3>

              <p className="mt-2 min-h-10 text-sm text-gray-500">
                {category.description}
              </p>

              <div className="mt-6 border-t border-gray-100 pt-4">
                <div className="flex items-center justify-between gap-3">
                  <span className="text-sm text-gray-500">
                    Product category
                  </span>

                  <div className="flex gap-2">
                    <button
                      title="Edit category"
                      onClick={() => alert("Edit category: " + category.name)}
                      className="rounded-lg border border-gray-200 p-2 text-gray-600 transition hover:bg-orange-50 hover:text-orange-800"
                    >
                      <FiEdit2 size={16} />
                    </button>

                    <button
                      title="Delete category"
                      onClick={() => alert("Delete category: " + category.name)}
                      className="rounded-lg border border-gray-200 p-2 text-red-600 transition hover:bg-red-50"
                    >
                      <FiTrash2 size={16} />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default AdminCategories;
