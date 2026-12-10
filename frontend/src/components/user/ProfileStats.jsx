import React from "react";
import { FiShoppingBag, FiUser, FiCheckCircle } from "react-icons/fi";

const ProfileStats = ({ user, totalOrders = 0 }) => {
  const stats = [
    {
      title: "Total Orders",
      value: totalOrders,
      icon: FiShoppingBag,
    },
    {
      title: "Account Type",
      value: user?.role || "Customer",
      icon: FiUser,
    },
    {
      title: "Email Status",
      value: user?.emailVerified ? "Verified" : "Pending",
      icon: FiCheckCircle,
    },
  ];

  return (
    <div className="mb-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
      {stats.map((item) => {
        const Icon = item.icon;

        return (
          <div
            key={item.title}
            className="rounded-2xl border border-orange-100 bg-white p-5 shadow-sm"
          >
            <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-xl bg-orange-100 text-orange-900">
              <Icon size={22} />
            </div>

            <p className="text-sm text-stone-500">{item.title}</p>

            <h3 className="mt-1 text-2xl font-extrabold text-orange-950">
              {item.value}
            </h3>
          </div>
        );
      })}
    </div>
  );
};

export default ProfileStats;
