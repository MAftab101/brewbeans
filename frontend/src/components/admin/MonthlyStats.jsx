import React from "react";
import { FiTrendingUp, FiTrendingDown } from "react-icons/fi";

const StatCard = ({ title, value, percentage, change, color, positive }) => {
  const radius = 27;
  const circumference = 2 * Math.PI * radius;
  const progress = (percentage / 100) * circumference;

  return (
    <div className="flex min-w-0 items-center justify-between gap-2 rounded-xl border border-gray-200 bg-white p-2 shadow-sm transition hover:shadow-md sm:p-4">
      {/* Left Side */}
      <div className="min-w-0 flex-1">
        <p className="truncate text-xs text-gray-500 sm:text-sm">{title}</p>

        <h2 className="mt-2 wrap-break-words text-base font-bold text-gray-900 sm:text-lg xl:text-xl">
          {value}
        </h2>

        <div className="mt-2 flex flex-wrap items-center gap-1">
          <span
            className={`flex items-center gap-1 text-xs font-semibold ${
              positive ? "text-green-600" : "text-red-600"
            }`}
          >
            {positive ? (
              <FiTrendingUp size={13} />
            ) : (
              <FiTrendingDown size={13} />
            )}
            {change}
          </span>

          <span className="text-[10px] text-gray-400 sm:text-xs">
            vs last month
          </span>
        </div>
      </div>

      {/* Circular Progress */}
      <div className="relative flex h-14 w-14 shrink-0 items-center justify-center sm:h-16 sm:w-16">
        <svg
          width="100%"
          height="100%"
          viewBox="0 0 76 76"
          className="-rotate-90"
        >
          <circle
            cx="38"
            cy="38"
            r={radius}
            fill="none"
            stroke="#e5e7eb"
            strokeWidth="6"
          />

          <circle
            cx="38"
            cy="38"
            r={radius}
            fill="none"
            stroke={color}
            strokeWidth="6"
            strokeLinecap="round"
            strokeDasharray={`${progress} ${circumference}`}
          />
        </svg>

        <span className="absolute text-xs font-bold text-gray-700 sm:text-sm">
          {percentage}%
        </span>
      </div>
    </div>
  );
};

const MonthlyStats = ({
  stats = [
    {
      id: 1,
      title: "Monthly Sales",
      value: "Rs. 245,600",
      percentage: 76,
      change: "+18.5%",
      color: "#16a34a",
      positive: true,
    },
    {
      id: 2,
      title: "Total Orders",
      value: "1,248",
      percentage: 68,
      change: "+12.4%",
      color: "#2563eb",
      positive: true,
    },
    {
      id: 3,
      title: "Total Products",
      value: "356",
      percentage: 42,
      change: "-4.2%",
      color: "#ea580c",
      positive: false,
    },
  ],
}) => {
  return (
    <div className="grid grid-cols-3 gap-3 ">
      {stats.map((stat) => (
        <StatCard key={stat.id} {...stat} />
      ))}
    </div>
  );
};

export default MonthlyStats;
