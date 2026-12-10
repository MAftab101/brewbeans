import React from "react";
import { FiCoffee } from "react-icons/fi";

const ProfileHeader = ({ user }) => {
  return (
    <div className="mb-6 rounded-2xl bg-orange-950 p-6 text-white shadow-lg">
      <div className="flex items-center gap-4">
        <div className="flex h-16 w-16 items-center justify-center rounded-full bg-amber-300 text-2xl font-extrabold text-orange-950">
          {user?.name?.charAt(0)?.toUpperCase() || "U"}
        </div>

        <div>
          <p className="text-sm text-amber-300">Welcome back!</p>

          <h1 className="text-2xl font-extrabold">
            {user?.name || "Coffee Lover"}
          </h1>

          <p className="mt-1 text-sm text-orange-200">
            Manage your BrewBeans account
          </p>
        </div>

        <FiCoffee className="ml-auto hidden text-5xl text-amber-300/70 sm:block" />
      </div>
    </div>
  );
};

export default ProfileHeader;
