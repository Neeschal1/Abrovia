import React from "react";
import {
  BlackHeading,
  BlueHeading,
  Description,
  Tags,
} from "../../../components/componentsLayout";
import { WHY_ABROVIA_FEATURES } from "./whyAbroviaData";

const FeatureCard = ({ feature }) => (
  <div className="flex h-full flex-col rounded-3xl border border-border bg-surface p-6 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-md sm:p-7">
    <span
      className={`flex h-12 w-12 items-center justify-center rounded-2xl ${feature.tint}`}
    >
      <feature.icon size={22} />
    </span>
    <h3 className="mt-4 text-[16px] font-bold text-text">{feature.title}</h3>
    <p className="mt-2 flex-1 text-[13px] leading-6 text-mutedtext">
      {feature.description}
    </p>
  </div>
);

const WhyAbrovia = () => {
  return (
    <section className="relative w-full overflow-hidden bg-background px-5 py-12 sm:px-8 sm:py-16 lg:px-12 lg:py-20 xl:px-16">
      <div className="relative z-10 mx-auto w-full max-w-[1600px]">
        <div className="flex flex-col items-center text-center">
          <Tags tagText="Why Abrovia" />
          <div className="flex flex-col items-center gap-mid sm:flex-row sm:flex-wrap sm:justify-center">
            <BlackHeading text="Everything Abroad," />
            <BlueHeading text="One Platform" />
          </div>
          <div className="max-w-2xl">
            <Description text="Stop juggling ten tabs and three consultancies. Research, compare, apply and track — together at last." />
          </div>
        </div>
        <div className="mt-10 grid grid-cols-1 gap-5 sm:mt-12 sm:grid-cols-2 sm:gap-6 lg:mt-14 lg:grid-cols-3 lg:gap-7">
          {WHY_ABROVIA_FEATURES.map((feature) => (
            <FeatureCard key={feature.title} feature={feature} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyAbrovia;
