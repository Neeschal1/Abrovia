import React from "react";
import { useNavigate } from "react-router-dom";
import {
  BlackHeading,
  BlueHeading,
  Description,
  PrimaryButton,
  Tags,
} from "../../../components/componentsLayout";
import { HOW_IT_WORKS_STEPS } from "./howItWorksData";

const StepCard = ({ item, index, total }) => (
  <div className="relative flex h-full flex-col rounded-3xl border border-border bg-surface p-6 shadow-sm sm:p-7">
    <div className="flex items-center justify-between">
      <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary text-white">
        <item.icon size={22} />
      </span>
      <span className="text-[28px] font-bold text-primary/15">{item.step}</span>
    </div>
    <h3 className="mt-4 text-[16px] font-bold text-text">{item.title}</h3>
    <p className="mt-2 flex-1 text-[13px] leading-6 text-mutedtext">
      {item.description}
    </p>
    {index < total - 1 && (
      <span
        aria-hidden="true"
        className="absolute top-1/2 -right-4 hidden h-0.5 w-8 -translate-y-1/2 rounded-full bg-primary/30 xl:block"
      />
    )}
  </div>
);

const HowItWorks = () => {
  const navigate = useNavigate();

  return (
    <section className="relative w-full overflow-hidden bg-background px-5 py-12 sm:px-8 sm:py-16 lg:px-12 lg:py-20 xl:px-16">
      <div className="relative z-10 mx-auto w-full max-w-[1600px]">
        <div className="flex flex-col items-center text-center">
          <Tags tagText="How It Works" />
          <div className="flex flex-col items-center gap-mid sm:flex-row sm:flex-wrap sm:justify-center">
            <BlackHeading text="Abroad In" />
            <BlueHeading text="Four Steps" />
          </div>
          <div className="max-w-2xl">
            <Description text="A guided path from confused to campus — most students finish step one today." />
          </div>
        </div>
        <div className="mt-10 grid grid-cols-1 gap-5 sm:mt-12 sm:grid-cols-2 sm:gap-6 lg:mt-14 xl:grid-cols-4 xl:gap-7">
          {HOW_IT_WORKS_STEPS.map((item, index) => (
            <StepCard key={item.step} item={item} index={index} total={HOW_IT_WORKS_STEPS.length} />
          ))}
        </div>
        <div className="mx-auto mt-10 flex w-full max-w-xs items-center justify-center">
          <PrimaryButton btnText="Start Step One — It's Free" navPath="/register" />
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
