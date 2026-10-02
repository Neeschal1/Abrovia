import React from "react";

const Stats = () => {
  return (
    <div className="relative w-full z-30 mt-0 lg:-mt-1 p-screen">
      <div className="grid overflow-hidden rounded-t-[28px] bg-primary px-6 py-7 sm:grid-cols-2 sm:px-8 lg:grid-cols-4 lg:px-10">
        <div className="border-b border-white/20 py-4 sm:border-r sm:pr-6 lg:border-b-0 lg:py-2">
          <p className="text-[28px] font-bold text-white">500+</p>

          <p className="mt-1 text-[11px] font-medium text-white/70">
            Universities to explore
          </p>
        </div>

        <div className="border-b border-white/20 py-4 sm:pl-6 lg:border-b-0 lg:border-r lg:pr-6 lg:py-2">
          <p className="text-[28px] font-bold text-white">2K+</p>

          <p className="mt-1 text-[11px] font-medium text-white/70">
            Programs & courses
          </p>
        </div>

        <div className="border-b border-white/20 py-4 sm:border-r sm:pl-6 lg:border-b-0 lg:pr-6 lg:py-2">
          <p className="text-[28px] font-bold text-white">50+</p>

          <p className="mt-1 text-[11px] font-medium text-white/70">
            Study destinations
          </p>
        </div>

        <div className="py-4 sm:pl-6 lg:py-2">
          <div className="flex items-center gap-2">
            <p className="text-[28px] font-bold text-white">4.9</p>

            <span className="text-[18px] text-secondary">★</span>
          </div>

          <p className="mt-1 text-[11px] font-medium text-white/70">
            Student experience rating
          </p>
        </div>
      </div>
    </div>
  );
};

export default Stats;
