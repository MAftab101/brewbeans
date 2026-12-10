import { useState } from "react";
import {
  FiBell,
  FiChevronDown,
  FiUser,
  FiSettings,
  FiLogOut,
  FiShield,
  FiSearch,
} from "react-icons/fi";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleLogout = () => {
    localStorage.removeItem("token");
    setIsMenuOpen(false);
    window.location.href = "/login";
  };

  return (
    <header className="sticky top-0 z-40 border-b border-gray-200 bg-white/95  py-2 pl-0 pr-4  backdrop-blur sm:px-6 lg:px-8">
      <div className="flex items-center justify-between gap-4">
        {/* Left: Page heading */}
        <div className="min-w-0">
          <h1 className="mt-1 text-lg font-bold text-gray-900 sm:text-2xl">
            Welcome back!
          </h1>

          <p className="mt-1 hidden text-sm text-gray-500 sm:block">
            Manage your store from one place.
          </p>
        </div>

        {/* Right: Actions */}
        <div className="flex shrink-0 items-center gap-3 sm:gap-5">
          {/* Search */}
          <button
            type="button"
            title="Search"
            className="hidden h-10 w-10 items-center justify-center rounded-xl
            border border-gray-200 text-gray-600 transition
            hover:bg-orange-50 hover:text-orange-700 sm:flex"
          >
            <FiSearch size={19} />
          </button>

          {/* Notifications */}
          <button
            type="button"
            title="Notifications"
            className="relative flex h-10 w-10 items-center justify-center
            rounded-xl border border-gray-200 text-gray-600 transition
            hover:bg-orange-50 hover:text-orange-700"
          >
            <FiBell size={19} />

            <span
              className="absolute right-2 top-2 h-2 w-2 rounded-full
            border border-white bg-orange-600"
            />
          </button>

          {/* Profile dropdown */}
          <div className="relative">
            <button
              type="button"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-expanded={isMenuOpen}
              aria-haspopup="menu"
              className="flex items-center gap-2 rounded-xl border
              border-gray-200 p-1.5 pr-2 transition hover:bg-gray-50
              sm:gap-3 sm:pr-3"
            >
              <img
                src="https://png.pngtree.com/png-vector/20231019/ourmid/pngtree-user-profile-avatar-png-image_10211467.png"
                alt="Admin profile"
                className="h-9 w-9 rounded-lg object-cover"
              />

              <div className="hidden text-left sm:block">
                <p className="text-sm font-semibold text-gray-800">Admin</p>
                <p className="text-xs text-gray-500">Store Manager</p>
              </div>

              <FiChevronDown
                className={`hidden text-gray-500 transition-transform sm:block
                ${isMenuOpen ? "rotate-180" : ""}`}
              />
            </button>

            {/* Dropdown menu */}
            {isMenuOpen && (
              <div
                role="menu"
                className="absolute right-0 mt-3 w-60 overflow-hidden
                rounded-2xl border border-gray-100 bg-white py-2
                shadow-xl shadow-gray-200/60"
              >
                <div className="border-b border-gray-100 px-4 py-3">
                  <p className="font-semibold text-gray-900">Admin Account</p>
                  <p className="mt-1 truncate text-xs text-gray-500">
                    Manage your account
                  </p>
                </div>

                <button
                  type="button"
                  role="menuitem"
                  onClick={() => setIsMenuOpen(false)}
                  className="flex w-full items-center gap-3 px-4 py-3
                  text-sm text-gray-700 transition hover:bg-orange-50
                  hover:text-orange-800"
                >
                  <FiUser size={17} />
                  My Profile
                </button>

                <button
                  type="button"
                  role="menuitem"
                  onClick={() => setIsMenuOpen(false)}
                  className="flex w-full items-center gap-3 px-4 py-3
                  text-sm text-gray-700 transition hover:bg-orange-50
                  hover:text-orange-800"
                >
                  <FiSettings size={17} />
                  Settings
                </button>

                <div className="my-1 border-t border-gray-100" />

                <div className="px-4 py-2">
                  <p className="flex items-center gap-2 text-xs text-gray-400">
                    <FiShield size={14} />
                    Secure admin area
                  </p>
                </div>

                <button
                  type="button"
                  role="menuitem"
                  onClick={handleLogout}
                  className="flex w-full items-center gap-3 px-4 py-3
                  text-sm font-medium text-red-600 transition
                  hover:bg-red-50"
                >
                  <FiLogOut size={17} />
                  Logout
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
