import React from "react";
import { buildLandingStats } from "./statsData";

const StatCell = ({ stat, index, total }) => {
  const borders = [
    "border-b border-white/20 py-4 sm:border-r sm:pr-6 lg:border-b-0 lg:py-2",
    "border-b border-white/20 py-4 sm:pl-6 lg:border-b-0 lg:border-r lg:pr-6 lg:py-2",
    "border-b border-white/20 py-4 sm:border-r sm:pl-6 lg:border-b-0 lg:pr-6 lg:py-2",
    "py-4 sm:pl-6 lg:py-2",
  ];

  return (
    <div className={borders[index % borders.length]}>
      {stat.star ? (
        <div className="flex items-center gap-2">
          <p className="text-[28px] font-bold text-white">{stat.value}</p>
          <span className="text-[18px] text-secondary">★</span>
        </div>
      ) : (
        <p className="text-[28px] font-bold text-white">{stat.value}</p>
      )}
      <p className="mt-1 text-[11px] font-medium text-white/70">{stat.label}</p>
    </div>
  );
};

const Stats = () => {
  const stats = buildLandingStats();

  return (
    <div className="relative w-full z-30 mt-0 lg:-mt-1 p-screen">
      <div className="grid overflow-hidden rounded-t-[28px] bg-primary px-6 py-7 sm:grid-cols-2 sm:px-8 lg:grid-cols-4 lg:px-10">
        {stats.map((stat, index) => (
          <StatCell key={stat.label} stat={stat} index={index} total={stats.length} />
        ))}
      </div>
    </div>
  );
};

export default Stats;
