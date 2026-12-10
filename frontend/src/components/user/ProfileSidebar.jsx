import React from "react";
import { useNavigate } from "react-router-dom";

import {
  FiUser,
  FiShoppingBag,
  FiMapPin,
  FiLock,
  FiLogOut,
} from "react-icons/fi";

import { useAuth } from "../../context/AuthContext";

const ProfileSidebar = ({ activeTab, setActiveTab }) => {
  const { logout } = useAuth();
  const navigate = useNavigate();

  const menuItems = [
    { name: "Overview", icon: FiUser },
    { name: "My Orders", icon: FiShoppingBag },
    { name: "Addresses", icon: FiMapPin },
    { name: "Security", icon: FiLock },
  ];

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <aside className="w-full rounded-2xl bg-orange-950 p-5 text-white lg:w-72">
      <h2 className="mb-6 text-xl font-extrabold text-amber-300">My Account</h2>

      <nav className="space-y-2">
        {menuItems.map((item) => {
          const Icon = item.icon;

          return (
            <button
              key={item.name}
              type="button"
              onClick={() => setActiveTab(item.name)}
              className={`flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold transition ${
                activeTab === item.name
                  ? "bg-orange-800 text-amber-300"
                  : "text-orange-100 hover:bg-orange-900"
              }`}
            >
              <Icon size={19} />
              {item.name}
            </button>
          );
        })}
      </nav>

      <div className="mt-8 border-t border-orange-800 pt-5">
        <button
          type="button"
          onClick={handleLogout}
          className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold text-orange-200 transition hover:bg-orange-900 hover:text-white"
        >
          <FiLogOut size={19} />
          Logout
        </button>
      </div>
    </aside>
  );
};

export default ProfileSidebar;
