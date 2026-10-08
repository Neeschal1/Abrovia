import React, { useRef } from "react";
import {
  BlackHeading,
  BlueHeading,
  Description,
  Tags,
} from "../../../components/componentsLayout";
import { WHY_ABROVIA_FEATURES } from "./whyAbroviaData";
import { useFloat, useReveal } from "../animations/useReveal";
import { handleImgError } from "../animations/images";

const FeatureCard = ({ feature, index }) => (
  <div
    data-reveal
    data-delay={(index % 3) * 0.12}
    className={`group flex h-full flex-col overflow-hidden rounded-3xl border border-border bg-surface shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg ${
      feature.span ? "sm:col-span-2 lg:col-span-2" : ""
    }`}
  >
    <div className={`relative overflow-hidden ${feature.span ? "h-56 sm:h-64" : "h-44"}`}>
      <img
        src={feature.image}
        alt={feature.title}
        loading="lazy"
        onError={handleImgError}
        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/10 to-transparent" />
      <span
        data-float
        className={`absolute left-4 top-4 flex h-11 w-11 items-center justify-center rounded-2xl bg-white/95 shadow-md ${feature.tint.split(" ")[1]}`}
      >
        <feature.icon size={20} />
      </span>
      {feature.span && (
        <div className="absolute bottom-4 left-4 right-4 flex gap-2">
          {feature.stats.map((stat) => (
            <span
              key={stat.label}
              className="flex-1 rounded-xl bg-white/90 px-3 py-2 text-center backdrop-blur-sm"
            >
              <span className="block text-[15px] font-bold text-text">{stat.value}</span>
              <span className="block text-[10px] font-medium text-mutedtext">{stat.label}</span>
            </span>
          ))}
        </div>
      )}
    </div>
    <div className="flex flex-1 flex-col p-5 sm:p-6">
      <h3 className="text-[16px] font-bold text-text transition-colors group-hover:text-primary">
        {feature.title}
      </h3>
      <p className="mt-2 flex-1 text-[13px] leading-6 text-mutedtext">
        {feature.description}
      </p>
    </div>
  </div>
);

const WhyAbrovia = () => {
  const ref = useRef(null);
  useReveal(ref);
  useFloat(ref);

  return (
    <section
      ref={ref}
      className="relative w-full overflow-hidden bg-background px-5 py-12 sm:px-8 sm:py-16 lg:px-12 lg:py-20 xl:px-16"
    >
      <div className="pointer-events-none absolute -left-24 top-1/3 h-72 w-72 rounded-full bg-primarylight/50 blur-3xl" />
      <div className="relative z-10 mx-auto w-full max-w-[1600px]">
        <div data-reveal className="flex flex-col items-center text-center">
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
          {WHY_ABROVIA_FEATURES.map((feature, index) => (
            <FeatureCard key={feature.title} feature={feature} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyAbrovia;
