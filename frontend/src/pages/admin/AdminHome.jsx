import React from "react";
import MonthlyStats from "../../components/admin/MonthlyStats";

const AdminHome = () => {
  return (
    <>
      <div className="space-y-2 px-7 py-2">
        <div>
          <p className="mt-1 text-sm text-black font-bold">
            Here's what's happening with your store this month.
          </p>
        </div>

        <MonthlyStats />
      </div>
    </>
  );
};

export default AdminHome;
