import React, { useState } from "react";
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
} from "recharts";
import {
  FiDollarSign,
  FiShoppingBag,
  FiTrendingUp,
  FiPackage,
} from "react-icons/fi";

// Sample weekly data
const weeklyData = [
  { day: "Mon", sales: 8500, orders: 4 },
  { day: "Tue", sales: 12000, orders: 6 },
  { day: "Wed", sales: 9500, orders: 5 },
  { day: "Thu", sales: 16000, orders: 8 },
  { day: "Fri", sales: 14000, orders: 7 },
  { day: "Sat", sales: 22000, orders: 11 },
  { day: "Sun", sales: 18000, orders: 9 },
];

// Sample monthly revenue
const monthlyData = [
  { month: "May", revenue: 85000 },
  { month: "Jun", revenue: 110000 },
  { month: "Jul", revenue: 95000 },
  { month: "Aug", revenue: 140000 },
  { month: "Sep", revenue: 125000 },
  { month: "Oct", revenue: 175000 },
];

// Sample order status data
const orderStatusData = [
  { name: "Processing", value: 12 },
  { name: "Shipped", value: 8 },
  { name: "Delivered", value: 25 },
  { name: "Cancelled", value: 4 },
];

const COLORS = ["#F59E0B", "#3B82F6", "#16A34A", "#EF4444"];

const formatPKR = (value) => `PKR ${Number(value).toLocaleString()}`;

const Analytics = () => {
  const [period, setPeriod] = useState("week");

  const totalSales =
    period === "week"
      ? weeklyData.reduce((sum, item) => sum + item.sales, 0)
      : monthlyData.reduce((sum, item) => sum + item.revenue, 0);

  const totalOrders = weeklyData.reduce((sum, item) => sum + item.orders, 0);

  const averageSales = Math.round(
    totalSales / (period === "week" ? weeklyData.length : monthlyData.length),
  );

  const chartData = period === "week" ? weeklyData : monthlyData;

  return (
    <div className="min-h-screen bg-gray-50 p-4 sm:p-6 lg:p-8">
      {/* Header */}
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 sm:text-3xl">
            Analytics
          </h1>
          <p className="mt-2 text-sm text-gray-500">
            Monitor BrewBeans sales and order performance.
          </p>
        </div>

        <select
          value={period}
          onChange={(e) => setPeriod(e.target.value)}
          className="rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm font-medium outline-none focus:border-orange-700"
        >
          <option value="week">This Week</option>
          <option value="month">Monthly Overview</option>
        </select>
      </div>

      {/* Summary Cards */}
      <div className="mb-8 grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
        <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <p className="text-sm text-gray-500">Total Sales</p>
            <span className="rounded-xl bg-orange-100 p-3 text-orange-800">
              <FiDollarSign size={22} />
            </span>
          </div>
          <h2 className="mt-4 text-2xl font-bold text-gray-900">
            PKR {totalSales.toLocaleString()}
          </h2>
          <p className="mt-2 text-xs text-gray-500">
            Based on selected sample data
          </p>
        </div>

        <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <p className="text-sm text-gray-500">Weekly Orders</p>
            <span className="rounded-xl bg-blue-100 p-3 text-blue-700">
              <FiShoppingBag size={22} />
            </span>
          </div>
          <h2 className="mt-4 text-2xl font-bold text-gray-900">
            {totalOrders}
          </h2>
          <p className="mt-2 text-xs text-gray-500">
            Orders across the displayed week
          </p>
        </div>

        <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <p className="text-sm text-gray-500">Average Sales</p>
            <span className="rounded-xl bg-green-100 p-3 text-green-700">
              <FiTrendingUp size={22} />
            </span>
          </div>
          <h2 className="mt-4 text-2xl font-bold text-gray-900">
            PKR {averageSales.toLocaleString()}
          </h2>
          <p className="mt-2 text-xs text-gray-500">
            Average per displayed day or month
          </p>
        </div>

        <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <p className="text-sm text-gray-500">Delivered Orders</p>
            <span className="rounded-xl bg-purple-100 p-3 text-purple-700">
              <FiPackage size={22} />
            </span>
          </div>
          <h2 className="mt-4 text-2xl font-bold text-gray-900">25</h2>
          <p className="mt-2 text-xs text-gray-500">Sample order status data</p>
        </div>
      </div>

      {/* Sales Chart */}
      <div className="mb-6 rounded-2xl border border-gray-100 bg-white p-5 shadow-sm sm:p-6">
        <div className="mb-6">
          <h2 className="text-lg font-bold text-gray-900">Sales Overview</h2>
          <p className="mt-1 text-sm text-gray-500">
            {period === "week"
              ? "Daily sales for the week"
              : "Revenue by month"}
          </p>
        </div>

        <div className="h-80 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={chartData}>
              <defs>
                <linearGradient id="salesGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#C2410C" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#C2410C" stopOpacity={0} />
                </linearGradient>
              </defs>

              <CartesianGrid strokeDasharray="3 3" vertical={false} />
              <XAxis
                dataKey={period === "week" ? "day" : "month"}
                axisLine={false}
                tickLine={false}
              />
              <YAxis
                axisLine={false}
                tickLine={false}
                tickFormatter={(value) => `${value / 1000}k`}
              />
              <Tooltip formatter={(value) => [formatPKR(value), "Sales"]} />
              <Area
                type="monotone"
                dataKey={period === "week" ? "sales" : "revenue"}
                stroke="#C2410C"
                strokeWidth={3}
                fill="url(#salesGradient)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Bottom Charts */}
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
        {/* Orders Bar Chart */}
        <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm sm:p-6">
          <h2 className="text-lg font-bold text-gray-900">Weekly Orders</h2>
          <p className="mt-1 text-sm text-gray-500">
            Number of orders received each day
          </p>

          <div className="mt-6 h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={weeklyData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="day" axisLine={false} tickLine={false} />
                <YAxis
                  allowDecimals={false}
                  axisLine={false}
                  tickLine={false}
                />
                <Tooltip />
                <Bar
                  dataKey="orders"
                  name="Orders"
                  fill="#C2410C"
                  radius={[6, 6, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Order Status Pie Chart */}
        <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm sm:p-6">
          <h2 className="text-lg font-bold text-gray-900">Order Status</h2>
          <p className="mt-1 text-sm text-gray-500">
            Distribution of sample orders by status
          </p>

          <div className="mt-6 h-72">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={orderStatusData}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  outerRadius={90}
                  innerRadius={55}
                  paddingAngle={3}
                >
                  {orderStatusData.map((entry, index) => (
                    <Cell
                      key={entry.name}
                      fill={COLORS[index % COLORS.length]}
                    />
                  ))}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Analytics;
