import React, { useRef } from "react";
import { BlackHeading, BlueHeading, Description, Tags } from "../../components/componentsLayout";
import { useReveal } from "../home/animations/useReveal";

const MILESTONES = [
  { year: "2024", title: "The wrong invoice", description: "A friend overpays tuition by 3×. Abrovia is sketched on a napkin in Butwal." },
  { year: "2025", title: "First 50 universities", description: "Hand-verified listings with real portals, deadlines and dollar pricing." },
  { year: "2025", title: "NPR pricing goes live", description: "Every fee converts to rupees at the live rate. Students finally stop guessing." },
  { year: "2026", title: "Matches & Pro launch", description: "Profile-based top picks, application tracking and 300+ universities across 40+ countries." },
  { year: "Next", title: "Visa copilots", description: "Interview prep, document vaults and counsellor matching — already in the works." },
];

const AboutTimeline = () => {
  const ref = useRef(null);
  useReveal(ref);

  return (
    <section ref={ref} className="w-full bg-background px-5 py-12 sm:px-8 sm:py-16 lg:px-12 lg:py-20 xl:px-16">
      <div className="mx-auto w-full max-w-4xl">
        <div data-reveal className="flex flex-col items-center text-center">
          <Tags bgcolor="primarylight" tagText="Our Journey" />
          <div className="flex flex-col items-center gap-mid sm:flex-row sm:flex-wrap sm:justify-center">
            <BlackHeading text="How We" />
            <BlueHeading text="Got Here" />
          </div>
          <div className="max-w-2xl">
            <Description text="Two years, one mission — and we're just getting started." />
          </div>
        </div>
        <div className="relative mt-10 sm:mt-12">
          <span aria-hidden="true" className="absolute bottom-2 left-4.75 top-2 w-0.5 rounded-full bg-primary/20 sm:left-1/2" />
          <div className="flex flex-col gap-6">
            {MILESTONES.map((milestone, index) => {
              const left = index % 2 === 0;
              return (
                <div
                  key={milestone.title}
                  data-reveal
                  className={`relative flex gap-4 sm:w-1/2 ${
                    left ? "sm:pr-10" : "sm:ml-auto sm:flex-row-reverse sm:pl-10 sm:text-right"
                  }`}
                >
                  <span
                    className={`absolute top-1 z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-[11px] font-bold text-white shadow-md ${
                      milestone.year === "Next" ? "bg-secondary" : "bg-primary"
                    } left-0 sm:left-auto ${
                      left ? "sm:-right-5" : "sm:-left-5"
                    }`}
                  >
                    {milestone.year === "Next" ? "→" : milestone.year.slice(2)}
                  </span>
                  <div className="ml-14 flex-1 rounded-3xl border border-border bg-surface p-5 shadow-sm sm:ml-0 sm:p-6">
                    <p className="text-[11px] font-bold uppercase tracking-wide text-primary">
                      {milestone.year}
                    </p>
                    <h3 className="mt-1 text-[16px] font-bold text-text">{milestone.title}</h3>
                    <p className="mt-1.5 text-[13px] leading-6 text-mutedtext">
                      {milestone.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutTimeline;
