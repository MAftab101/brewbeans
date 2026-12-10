import React from "react";
import { Outlet } from "react-router-dom";
import SideBar from "../components/admin/SideBar";
import Header from "../components/admin/Header";

const AdminLayout = () => {
  return (
    <div className="flex min-h-screen bg-gray-100">
      <aside className="hidden w-1/4 shrink-0 lg:block ">
        <SideBar />
      </aside>
      <div className="min-w-0 flex-3 col-3">
        <Header />

        <main className="px-3 py-4">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default AdminLayout;
