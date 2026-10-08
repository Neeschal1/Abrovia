import React from "react";

const StatCard = ({ title, value, description }) => {
  return (
    <div className="rounded-2xl border border-border bg-surface p-5 transition hover:-translate-y-0.5 hover:shadow-md">
      <p className="text-sm font-medium text-mutedtext">
        {title}
      </p>

      <h3 className="mt-3 text-3xl font-bold text-text">
        {value}
      </h3>

      <p className="mt-2 text-xs font-medium text-primary">
        {description}
      </p>
    </div>
  );
};

export default StatCard;