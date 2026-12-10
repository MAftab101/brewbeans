import { useState, useEffect, useRef } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";

import {
  FaBars,
  FaTimes,
  FaSearch,
  FaUser,
  FaShoppingCart,
  FaSignInAlt,
  FaUserPlus,
  FaSignOutAlt,
  FaUserCircle,
} from "react-icons/fa";

import logo from "../../assets/images/logo.png";
import { useAuth } from "../../context/AuthContext";

const Navbar = ({ cartCount = 0 }) => {
  const { token, user, logout } = useAuth();

  const [menuOpen, setMenuOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const [search, setSearch] = useState("");

  const location = useLocation();
  const navigate = useNavigate();
  const dropdownRef = useRef(null);

  const isLoggedIn = Boolean(token);
  const userName = user?.name || "User";
  const userInitial = userName.charAt(0).toUpperCase();

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleOutsideClick = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setUserMenuOpen(false);
      }
    };

    document.addEventListener("mousedown", handleOutsideClick);

    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
    };
  }, []);

  // Close menus when route changes
  useEffect(() => {
    setMenuOpen(false);
    setUserMenuOpen(false);
  }, [location.pathname]);

  const closeMenu = () => {
    setMenuOpen(false);
    setUserMenuOpen(false);
  };

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "Shop", path: "/shop" },
    { name: "Signup", path: "/signup" },
    { name: "Contact", path: "/contact" },
  ];

  const handleSearch = (e) => {
    e.preventDefault();

    if (search.trim()) {
      navigate(`/shop?search=${encodeURIComponent(search.trim())}`);
      setSearch("");
      closeMenu();
    }
  };

  const logoutUser = () => {
    logout();
    closeMenu();
    navigate("/login", { replace: true });
  };

  return (
    <header className="relative z-50 w-full">
      {/* Announcement Bar */}
      <div className="hidden w-full bg-orange-950 py-2 text-center text-xs font-semibold tracking-wide text-orange-100 lg:block">
        ☕ From the world's finest origins to your cup, every brew reflects our
        commitment to excellence ☕
      </div>

      {/* Main Navbar */}
      <nav className="relative mx-auto flex w-full max-w-7xl items-center justify-between gap-4 bg-orange-950 px-4 py-2.5 shadow-md sm:px-6 lg:px-8">
        {/* Logo */}
        <Link
          to="/"
          onClick={closeMenu}
          className="flex shrink-0 items-center gap-1"
        >
          <img
            src={logo}
            alt="BrewBeans"
            className="h-11 w-11 rounded-lg object-contain"
          />

          <h3 className="text-xl font-extrabold tracking-tight text-white sm:text-2xl">
            Brew<span className="text-orange-300">Beans</span>
          </h3>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-1 lg:flex">
          {navLinks.map((item) => {
            const isActive = location.pathname === item.path;

            return (
              <Link
                key={item.name}
                to={item.path}
                className={`rounded-full px-3 py-2 text-sm font-semibold transition-all duration-200 ${
                  isActive
                    ? "bg-orange-800 text-orange-200"
                    : "text-white hover:bg-orange-900 hover:text-orange-300"
                }`}
              >
                {item.name}
              </Link>
            );
          })}
        </div>

        {/* Desktop Right Actions */}
        <div className="hidden items-center gap-3 lg:flex">
          {/* Search */}
          <form
            onSubmit={handleSearch}
            className="flex w-44 items-center gap-2 rounded-full border border-orange-800 bg-white px-3 py-2 transition-all focus-within:border-orange-400 xl:w-56"
          >
            <FaSearch className="shrink-0 text-sm text-orange-950" />

            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search coffee..."
              className="w-full bg-transparent text-xs text-orange-950 outline-none placeholder:text-gray-400"
            />
          </form>

          {/* User Dropdown */}
          <div className="relative" ref={dropdownRef}>
            <button
              type="button"
              onClick={() => setUserMenuOpen((prev) => !prev)}
              aria-label="User account"
              aria-expanded={userMenuOpen}
              className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-orange-300 bg-orange-900 text-lg font-bold text-white transition hover:bg-orange-800"
            >
              {isLoggedIn ? userInitial : <FaUser size={14} />}
            </button>

            {userMenuOpen && (
              <div className="absolute right-0 top-full mt-3 w-64 overflow-hidden rounded-xl border border-orange-100 bg-white shadow-xl">
                {/* Dropdown Header */}
                <div className="bg-orange-950 px-5 py-4 text-white">
                  {isLoggedIn ? (
                    <>
                      <p className="text-xs text-orange-300">Welcome back!</p>

                      <h3 className="mt-1 text-lg font-bold">{userName}</h3>

                      <p className="mt-1 truncate text-xs text-orange-200">
                        {user?.email}
                      </p>
                    </>
                  ) : (
                    <>
                      <h3 className="text-base font-bold">
                        Welcome to BrewBeans!
                      </h3>

                      <p className="mt-1 text-xs text-orange-200">
                        Your perfect coffee experience starts here.
                      </p>
                    </>
                  )}
                </div>

                {/* Dropdown Body */}
                <div className="space-y-2 p-4">
                  {isLoggedIn ? (
                    <>
                      <Link
                        to="/profile"
                        onClick={closeMenu}
                        className="flex w-full items-center gap-3 rounded-lg bg-orange-50 px-4 py-3 text-sm font-semibold text-orange-950 transition hover:bg-orange-100"
                      >
                        <FaUserCircle size={17} />
                        My Profile
                      </Link>

                      <button
                        type="button"
                        onClick={logoutUser}
                        className="flex w-full items-center gap-3 rounded-lg px-4 py-3 text-sm font-semibold text-red-600 transition hover:bg-red-50"
                      >
                        <FaSignOutAlt size={17} />
                        Logout
                      </button>
                    </>
                  ) : (
                    <>
                      <Link
                        to="/login"
                        onClick={closeMenu}
                        className="flex w-full items-center gap-3 rounded-lg bg-orange-950 px-4 py-3 text-sm font-semibold text-white transition hover:bg-orange-900"
                      >
                        <FaSignInAlt />
                        Login to Your Account
                      </Link>

                      <Link
                        to="/signup"
                        onClick={closeMenu}
                        className="flex w-full items-center gap-3 rounded-lg border border-orange-200 px-4 py-3 text-sm font-semibold text-orange-950 transition hover:bg-orange-50"
                      >
                        <FaUserPlus />
                        Create New Account
                      </Link>
                    </>
                  )}
                </div>

                {/* Dropdown Footer */}
                <div className="border-t border-gray-100 px-4 py-3 text-center">
                  <p className="text-xs text-gray-500">
                    Enjoy every sip with BrewBeans ☕
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* Desktop Cart */}
          <Link
            to="/cart"
            aria-label="Shopping Cart"
            className="relative flex h-9 w-9 items-center justify-center rounded-full border border-orange-800 bg-orange-900 text-white transition hover:bg-orange-800"
          >
            <FaShoppingCart size={15} />

            {cartCount > 0 && (
              <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-orange-300 text-[10px] font-bold text-orange-950 ring-2 ring-orange-950">
                {cartCount}
              </span>
            )}
          </Link>
        </div>

        {/* Mobile Actions */}
        <div className="flex items-center gap-3 lg:hidden">
          {/* Mobile Cart */}
          <Link
            to="/cart"
            onClick={closeMenu}
            aria-label="Shopping Cart"
            className="relative flex h-9 w-9 items-center justify-center rounded-full bg-orange-900 text-white"
          >
            <FaShoppingCart size={15} />

            {cartCount > 0 && (
              <span className="absolute -right-1 -top-1 flex h-4 w-4 items-center justify-center rounded-full bg-orange-300 text-[9px] font-bold text-orange-950">
                {cartCount}
              </span>
            )}
          </Link>

          {/* Hamburger */}
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            className="p-2 text-xl text-white"
          >
            {menuOpen ? <FaTimes /> : <FaBars />}
          </button>
        </div>
      </nav>

      {/* Mobile Overlay */}
      <div
        onClick={closeMenu}
        className={`fixed inset-0 z-100 bg-black/50 transition-opacity duration-300 lg:hidden ${
          menuOpen
            ? "visible opacity-100"
            : "invisible pointer-events-none opacity-0"
        }`}
      />

      {/* Mobile Sidebar */}
      <aside
        className={`fixed left-0 top-0 z-110 flex h-screen w-[80%] max-w-[320px] flex-col bg-orange-950 shadow-2xl transition-transform duration-300 ease-in-out lg:hidden ${
          menuOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Sidebar Header */}
        <div className="flex items-center justify-between border-b border-orange-800 px-5 py-5">
          <Link to="/" onClick={closeMenu} className="flex items-center gap-2">
            <img
              src={logo}
              alt="BrewBeans"
              className="h-10 w-10 object-contain"
            />

            <h2 className="text-xl font-extrabold text-white">
              Brew<span className="text-orange-300">Beans</span>
            </h2>
          </Link>

          <button
            type="button"
            onClick={closeMenu}
            aria-label="Close sidebar"
            className="rounded-full bg-orange-900 p-2 text-white transition hover:bg-orange-800"
          >
            <FaTimes size={18} />
          </button>
        </div>

        {/* Mobile User Information */}
        {isLoggedIn && (
          <div className="flex items-center gap-3 border-b border-orange-800 px-5 py-5">
            <div className="flex h-11 w-11 items-center justify-center rounded-full border-2 border-orange-300 bg-orange-900 text-lg font-bold text-white">
              {userInitial}
            </div>

            <div className="min-w-0">
              <p className="truncate font-bold text-white">{userName}</p>

              <p className="truncate text-xs text-orange-300">{user?.email}</p>
            </div>
          </div>
        )}

        {/* Mobile Search */}
        <div className="px-5 py-5">
          <form
            onSubmit={handleSearch}
            className="flex items-center gap-3 rounded-xl bg-white px-4 py-3"
          >
            <FaSearch className="text-orange-950" />

            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search coffee..."
              className="w-full bg-transparent text-sm text-orange-950 outline-none placeholder:text-gray-400"
            />
          </form>
        </div>

        {/* Sidebar Content */}
        <div className="flex-1 overflow-y-auto px-5">
          <p className="mb-3 text-xs font-bold uppercase tracking-widest text-orange-400">
            Main Menu
          </p>

          <div className="flex flex-col gap-2">
            {navLinks.map((item) => {
              const isActive = location.pathname === item.path;

              return (
                <Link
                  key={item.name}
                  to={item.path}
                  onClick={closeMenu}
                  className={`rounded-xl px-4 py-3 text-sm font-semibold transition-all duration-200 ${
                    isActive
                      ? "bg-orange-800 text-orange-200"
                      : "text-white hover:bg-orange-900 hover:pl-6"
                  }`}
                >
                  {item.name}
                </Link>
              );
            })}
          </div>

          <hr className="my-6 border-orange-800" />

          {/* Account Section */}
          <p className="mb-3 text-xs font-bold uppercase tracking-widest text-orange-400">
            My Account
          </p>

          <div className="flex flex-col gap-2">
            {isLoggedIn ? (
              <>
                <Link
                  to="/profile"
                  onClick={closeMenu}
                  className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold text-white transition hover:bg-orange-900"
                >
                  <FaUserCircle />
                  My Profile
                </Link>

                <button
                  type="button"
                  onClick={logoutUser}
                  className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold text-white transition hover:bg-orange-900"
                >
                  <FaSignOutAlt />
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link
                  to="/login"
                  onClick={closeMenu}
                  className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold text-white transition hover:bg-orange-900"
                >
                  <FaSignInAlt />
                  Login
                </Link>

                <Link
                  to="/signup"
                  onClick={closeMenu}
                  className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold text-white transition hover:bg-orange-900"
                >
                  <FaUserPlus />
                  Create Account
                </Link>
              </>
            )}

            <Link
              to="/cart"
              onClick={closeMenu}
              className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold text-white transition hover:bg-orange-900"
            >
              <FaShoppingCart />
              Shopping Cart
              <span className="ml-auto rounded-full bg-orange-300 px-2 py-0.5 text-xs font-bold text-orange-950">
                {cartCount}
              </span>
            </Link>
          </div>
        </div>

        {/* Sidebar Footer */}
        <div className="border-t border-orange-800 px-5 py-5 text-center">
          <p className="text-sm font-semibold text-orange-200">BrewBeans ☕</p>

          <p className="mt-1 text-xs text-orange-400">
            Every cup tells a story.
          </p>
        </div>
      </aside>
    </header>
  );
};

export default Navbar;
