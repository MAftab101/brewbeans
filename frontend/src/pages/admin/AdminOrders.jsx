import React, { useState } from "react";
import {
  FiShoppingBag,
  FiClock,
  FiCheckCircle,
  FiDollarSign,
  FiSearch,
  FiEye,
  FiX,
} from "react-icons/fi";

const initialOrders = [
  {
    _id: "BB1001",
    customer: "Ali Ahmed",
    email: "ali@example.com",
    date: "2026-10-27",
    items: 2,
    total: 4998,
    paymentMethod: "Cash on Delivery",
    paymentStatus: "Pending",
    status: "Processing",
  },
  {
    _id: "BB1002",
    customer: "Sara Khan",
    email: "sara@example.com",
    date: "2026-10-26",
    items: 1,
    total: 2499,
    paymentMethod: "Online Payment",
    paymentStatus: "Paid",
    status: "Shipped",
  },
  {
    _id: "BB1003",
    customer: "Usman Tariq",
    email: "usman@example.com",
    date: "2026-10-25",
    items: 3,
    total: 7497,
    paymentMethod: "Cash on Delivery",
    paymentStatus: "Pending",
    status: "Delivered",
  },
  {
    _id: "BB1004",
    customer: "Ayesha Malik",
    email: "ayesha@example.com",
    date: "2026-10-24",
    items: 1,
    total: 3299,
    paymentMethod: "Online Payment",
    paymentStatus: "Paid",
    status: "Cancelled",
  },
];

const statusColors = {
  Processing: "bg-amber-100 text-amber-700",
  Shipped: "bg-blue-100 text-blue-700",
  Delivered: "bg-green-100 text-green-700",
  Cancelled: "bg-red-100 text-red-700",
};

const paymentColors = {
  Paid: "bg-green-100 text-green-700",
  Pending: "bg-amber-100 text-amber-700",
  Failed: "bg-red-100 text-red-700",
};

const AdminOrders = () => {
  const [orders, setOrders] = useState(initialOrders);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [selectedOrder, setSelectedOrder] = useState(null);

  const updateStatus = (orderId, newStatus) => {
    setOrders((previousOrders) =>
      previousOrders.map((order) =>
        order._id === orderId ? { ...order, status: newStatus } : order,
      ),
    );
  };

  const filteredOrders = orders.filter((order) => {
    const matchesSearch =
      order._id.toLowerCase().includes(search.toLowerCase()) ||
      order.customer.toLowerCase().includes(search.toLowerCase()) ||
      order.email.toLowerCase().includes(search.toLowerCase());

    const matchesStatus =
      statusFilter === "All" || order.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  const totalRevenue = orders
    .filter((order) => order.paymentStatus === "Paid")
    .reduce((sum, order) => sum + order.total, 0);

  return (
    <div className="min-h-screen bg-gray-50 p-4 sm:p-6 lg:p-8">
      {/* Page Header */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900 sm:text-3xl">
          Orders Management
        </h1>
        <p className="mt-2 text-sm text-gray-500">
          Track customer orders, payments and delivery status.
        </p>
      </div>

      {/* Summary Cards */}
      <div className="mb-8 grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
        <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <p className="text-sm text-gray-500">Total Orders</p>
            <span className="rounded-xl bg-orange-100 p-3 text-orange-800">
              <FiShoppingBag size={21} />
            </span>
          </div>
          <h2 className="mt-4 text-3xl font-bold text-gray-900">
            {orders.length}
          </h2>
          <p className="mt-2 text-xs text-gray-500">All customer orders</p>
        </div>

        <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <p className="text-sm text-gray-500">Processing</p>
            <span className="rounded-xl bg-amber-100 p-3 text-amber-700">
              <FiClock size={21} />
            </span>
          </div>
          <h2 className="mt-4 text-3xl font-bold text-gray-900">
            {orders.filter((o) => o.status === "Processing").length}
          </h2>
          <p className="mt-2 text-xs text-gray-500">Orders being prepared</p>
        </div>

        <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <p className="text-sm text-gray-500">Delivered</p>
            <span className="rounded-xl bg-green-100 p-3 text-green-700">
              <FiCheckCircle size={21} />
            </span>
          </div>
          <h2 className="mt-4 text-3xl font-bold text-gray-900">
            {orders.filter((o) => o.status === "Delivered").length}
          </h2>
          <p className="mt-2 text-xs text-gray-500">Successfully delivered</p>
        </div>

        <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <p className="text-sm text-gray-500">Paid Revenue</p>
            <span className="rounded-xl bg-blue-100 p-3 text-blue-700">
              <FiDollarSign size={21} />
            </span>
          </div>
          <h2 className="mt-4 text-2xl font-bold text-gray-900">
            PKR {totalRevenue.toLocaleString()}
          </h2>
          <p className="mt-2 text-xs text-gray-500">
            From orders marked as paid
          </p>
        </div>
      </div>

      {/* Orders Table */}
      <div className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">
        <div className="flex flex-col gap-4 border-b border-gray-100 p-5 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h2 className="text-lg font-bold text-gray-900">All Orders</h2>
            <p className="mt-1 text-sm text-gray-500">
              Review and manage customer purchases.
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row">
            <div className="relative">
              <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search orders..."
                className="w-full rounded-xl border border-gray-200 py-3 pl-10 pr-4 text-sm outline-none focus:border-orange-700 sm:w-64"
              />
            </div>

            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-orange-700"
            >
              <option value="All">All Statuses</option>
              <option value="Processing">Processing</option>
              <option value="Shipped">Shipped</option>
              <option value="Delivered">Delivered</option>
              <option value="Cancelled">Cancelled</option>
            </select>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-237.5 text-left">
            <thead className="bg-gray-50 text-xs uppercase tracking-wider text-gray-500">
              <tr>
                <th className="px-5 py-4">Order ID</th>
                <th className="px-5 py-4">Customer</th>
                <th className="px-5 py-4">Date</th>
                <th className="px-5 py-4">Total</th>
                <th className="px-5 py-4">Payment</th>
                <th className="px-5 py-4">Order Status</th>
                <th className="px-5 py-4">Details</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-100">
              {filteredOrders.map((order) => (
                <tr
                  key={order._id}
                  className="transition hover:bg-orange-50/40"
                >
                  <td className="px-5 py-5 font-semibold text-orange-800">
                    #{order._id}
                  </td>

                  <td className="px-5 py-5">
                    <p className="font-semibold text-gray-900">
                      {order.customer}
                    </p>
                    <p className="mt-1 text-xs text-gray-500">{order.email}</p>
                  </td>

                  <td className="px-5 py-5 text-sm text-gray-600">
                    {new Date(order.date).toLocaleDateString()}
                  </td>

                  <td className="px-5 py-5 font-semibold text-gray-900">
                    PKR {order.total.toLocaleString()}
                  </td>

                  <td className="px-5 py-5">
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-semibold ${
                        paymentColors[order.paymentStatus] ||
                        "bg-gray-100 text-gray-600"
                      }`}
                    >
                      {order.paymentStatus}
                    </span>
                    <p className="mt-2 text-xs text-gray-500">
                      {order.paymentMethod}
                    </p>
                  </td>

                  <td className="px-5 py-5">
                    <select
                      value={order.status}
                      onChange={(e) => updateStatus(order._id, e.target.value)}
                      disabled={
                        order.status === "Cancelled" ||
                        order.status === "Delivered"
                      }
                      className={`rounded-full border-0 px-3 py-2 text-xs font-semibold outline-none ${
                        statusColors[order.status] ||
                        "bg-gray-100 text-gray-700"
                      }`}
                    >
                      <option value="Processing">Processing</option>
                      <option value="Shipped">Shipped</option>
                      <option value="Delivered">Delivered</option>
                      <option value="Cancelled">Cancelled</option>
                    </select>
                  </td>

                  <td className="px-5 py-5">
                    <button
                      onClick={() => setSelectedOrder(order)}
                      title="View order details"
                      className="rounded-lg border border-gray-200 p-2 text-gray-600 transition hover:border-orange-300 hover:bg-orange-50 hover:text-orange-800"
                    >
                      <FiEye size={18} />
                    </button>
                  </td>
                </tr>
              ))}

              {filteredOrders.length === 0 && (
                <tr>
                  <td
                    colSpan="7"
                    className="px-5 py-12 text-center text-gray-500"
                  >
                    No orders found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="border-t border-gray-100 px-5 py-4 text-sm text-gray-500">
          Showing {filteredOrders.length} of {orders.length} orders
        </div>
      </div>

      {/* Order Details Modal */}
      {selectedOrder && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
          <div className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-xl">
            <div className="mb-5 flex items-center justify-between">
              <div>
                <h2 className="text-xl font-bold text-gray-900">
                  Order Details
                </h2>
                <p className="mt-1 text-sm text-orange-800">
                  #{selectedOrder._id}
                </p>
              </div>

              <button
                onClick={() => setSelectedOrder(null)}
                className="rounded-lg p-2 text-gray-500 hover:bg-gray-100"
                aria-label="Close details"
              >
                <FiX size={20} />
              </button>
            </div>

            <div className="space-y-4 text-sm">
              <div className="flex justify-between gap-4">
                <span className="text-gray-500">Customer</span>
                <span className="font-semibold text-gray-900">
                  {selectedOrder.customer}
                </span>
              </div>

              <div className="flex justify-between gap-4">
                <span className="text-gray-500">Email</span>
                <span className="font-semibold text-gray-900">
                  {selectedOrder.email}
                </span>
              </div>

              <div className="flex justify-between gap-4">
                <span className="text-gray-500">Items</span>
                <span className="font-semibold text-gray-900">
                  {selectedOrder.items}
                </span>
              </div>

              <div className="flex justify-between gap-4">
                <span className="text-gray-500">Payment Method</span>
                <span className="font-semibold text-gray-900">
                  {selectedOrder.paymentMethod}
                </span>
              </div>

              <div className="flex justify-between gap-4">
                <span className="text-gray-500">Payment Status</span>
                <span className="font-semibold text-gray-900">
                  {selectedOrder.paymentStatus}
                </span>
              </div>

              <div className="flex justify-between gap-4 border-t pt-4">
                <span className="text-gray-500">Order Total</span>
                <span className="text-lg font-bold text-orange-800">
                  PKR {selectedOrder.total.toLocaleString()}
                </span>
              </div>
            </div>

            <button
              onClick={() => setSelectedOrder(null)}
              className="mt-6 w-full rounded-xl bg-orange-800 py-3 font-semibold text-white hover:bg-orange-900"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminOrders;
