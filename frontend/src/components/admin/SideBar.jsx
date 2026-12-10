import React, { useState } from "react";
import { NavLink } from "react-router-dom";
import logo from "../../assets/images/logo.png";
import {
  FiGrid,
  FiPackage,
  FiTag,
  FiUsers,
  FiShoppingBag,
  FiBarChart2,
  FiSettings,
  FiHelpCircle,
  FiCoffee,
  FiX,
} from "react-icons/fi";

const SideBar = () => {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <>
      <div className="fixed w-[25%]">
        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMobileOpen(true)}
          aria-label="Open sidebar"
          className="fixed left-4 top-4 z-50 rounded-lg bg-gray-900 p-2 text-white shadow-lg lg:hidden"
        >
          <FiGrid size={22} />
        </button>

        {/* Mobile Background */}
        {mobileOpen && (
          <button
            type="button"
            aria-label="Close sidebar"
            onClick={() => setMobileOpen(false)}
            className="fixed inset-0 z-40 bg-black/50 lg:hidden"
          />
        )}

        {/* Sidebar */}
        <aside
          className={`
          fixed inset-y-0 left-0 z-50 flex h-screen w-64 flex-col
          border-r border-gray-800 bg-gray-950 text-white
          transition-transform duration-300
          ${mobileOpen ? "translate-x-0" : "-translate-x-full"}
          lg:static lg:h-screen lg:w-full lg:translate-x-0
        `}
        >
          {/* Logo */}
          <div className="flex h-20 shrink-0 items-center gap-3 border-b border-gray-800 px-5">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-orange-700">
              <img className="w-full h-8 object-cover" src={logo} alt="" />
            </div>

            <div>
              <h2 className="text-lg font-bold tracking-wide">BrewBeans</h2>
              <p className="text-xs text-gray-500">Admin Panel</p>
            </div>

            {/* Mobile Close Button */}
            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              aria-label="Close sidebar"
              className="ml-auto text-gray-400 hover:text-white lg:hidden"
            >
              <FiX size={21} />
            </button>
          </div>

          {/* Navigation Links */}
          <nav className="sidebar-scroll flex-1 overflow-y-auto px-3 py-6">
            <p className="mb-3 px-3 text-xs font-semibold uppercase tracking-widest text-gray-600">
              Main Menu
            </p>

            <div className="flex flex-col gap-2">
              {/* Dashboard */}
              <NavLink
                to="/admin/admin-home"
                end
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  `flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition ${
                    isActive
                      ? "bg-orange-700 text-white"
                      : "text-gray-400 hover:bg-gray-800 hover:text-white"
                  }`
                }
              >
                <FiGrid size={20} />
                <span>Dashboard</span>
              </NavLink>

              {/* Products */}
              <NavLink
                to="/admin/products"
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  `flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition ${
                    isActive
                      ? "bg-orange-700 text-white"
                      : "text-gray-400 hover:bg-gray-800 hover:text-white"
                  }`
                }
              >
                <FiPackage size={20} />
                <span>Products</span>
              </NavLink>

              {/* Categories */}
              <NavLink
                to="/admin/categories"
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  `flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition ${
                    isActive
                      ? "bg-orange-700 text-white"
                      : "text-gray-400 hover:bg-gray-800 hover:text-white"
                  }`
                }
              >
                <FiTag size={20} />
                <span>Categories</span>
              </NavLink>

              {/* Orders */}
              <NavLink
                to="/admin/orders"
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  `flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition ${
                    isActive
                      ? "bg-orange-700 text-white"
                      : "text-gray-400 hover:bg-gray-800 hover:text-white"
                  }`
                }
              >
                <FiShoppingBag size={20} />
                <span>Orders</span>
              </NavLink>

              {/* Customers */}
              <NavLink
                to="/admin/users"
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  `flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition ${
                    isActive
                      ? "bg-orange-700 text-white"
                      : "text-gray-400 hover:bg-gray-800 hover:text-white"
                  }`
                }
              >
                <FiUsers size={20} />
                <span>Customers</span>
              </NavLink>

              {/* Analytics */}
              <NavLink
                to="/admin/analytics"
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  `flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition ${
                    isActive
                      ? "bg-orange-700 text-white"
                      : "text-gray-400 hover:bg-gray-800 hover:text-white"
                  }`
                }
              >
                <FiBarChart2 size={20} />
                <span>Analytics</span>
              </NavLink>
            </div>

            <div className="my-6 border-t border-gray-800" />

            {/* Support */}
            <p className="mb-3 px-3 text-xs font-semibold uppercase tracking-widest text-gray-600">
              Support
            </p>

            <div className="flex flex-col gap-2">
              {/* Settings */}
              <NavLink
                to="/admin/settings"
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  `flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition ${
                    isActive
                      ? "bg-orange-700 text-white"
                      : "text-gray-400 hover:bg-gray-800 hover:text-white"
                  }`
                }
              >
                <FiSettings size={20} />
                <span>Settings</span>
              </NavLink>

              {/* Help Center */}
              <NavLink
                to="/admin/help"
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  `flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition ${
                    isActive
                      ? "bg-orange-700 text-white"
                      : "text-gray-400 hover:bg-gray-800 hover:text-white"
                  }`
                }
              >
                <FiHelpCircle size={20} />
                <span>Help Center</span>
              </NavLink>
            </div>
          </nav>

          {/* Footer */}
          <div className="shrink-0 border-t border-gray-800 px-4 py-4">
            <p className="text-center text-xs text-gray-600">
              © 2026 BrewBeans
            </p>
          </div>
        </aside>
      </div>
    </>
  );
};

export default SideBar;
