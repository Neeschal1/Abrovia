import React from "react";
import { Clock3, Hourglass, ArrowRight } from "lucide-react";
import { SecondaryButton } from "../../../components/buttons";

const Deadline = () => {
  return (
    <div
      id="deadlines"
      className="flex flex-col justify-between gap-mid rounded-2xl border border-secondary/30 bg-gradient-to-r from-secondary/10 via-secondary/5 to-transparent p-mid sm:p-5 md:flex-row md:items-center"
    >
      {/* Deadline Information */}
      <div className="flex items-start gap-3.5 sm:items-center">
        {/* Icon */}
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-secondary/20 text-secondarydark">
          <Clock3 size={21} strokeWidth={2} />
        </div>

        {/* Details */}
        <div>
          <div className="flex flex-wrap items-center gap-2">
            {/* Deadline Badge */}
            <span className="rounded bg-secondary/15 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-secondarydark sm:text-xs">
              Upcoming Deadline
            </span>

            {/* Days Left */}
            <span className="flex items-center gap-1 rounded-full bg-secondary/20 px-2.5 py-0.5 text-[10px] font-semibold text-secondarydark sm:text-xs">
              <Hourglass size={12} strokeWidth={2.5} />
              <span>44 days left</span>
            </span>
          </div>

          <h3 className="mt-1 text-sm font-semibold text-text sm:text-base">
            Technical University of Munich (TUM)
          </h3>

          <p className="text-[11px] text-mutedtext sm:text-xs">
            M.Sc. Informatics • Deadline:{" "}
            <span className="font-semibold text-text">
              12 Nov 2026
            </span>
          </p>
        </div>
      </div>

      {/* Action */}
      <div className="flex items-center gap-3">
        {/* <button
          type="button"
          className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-button bg-secondarydark px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:bg-secondary md:w-auto"
        >
          <span>View Application</span>

          <ArrowRight size={14} />
        </button> */}
        <SecondaryButton btnText="Apply Now!" />
      </div>
    </div>
  );
};

export default Deadline;