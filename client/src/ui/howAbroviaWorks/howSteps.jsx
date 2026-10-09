import React, { useRef } from "react";
import { Check } from "lucide-react";
import {
  BlackHeading,
  BlueHeading,
  Description,
  Tags,
} from "../../components/componentsLayout";
import { HOW_STEPS_DETAIL } from "./howStepsData";
import { useReveal } from "../home/animations/useReveal";
import { handleImgError, unsplash } from "../home/animations/images";

const StepRow = ({ item, index }) => {
  const flip = index % 2 === 1;

  return (
    <div
      data-reveal
      className="grid items-center gap-6 lg:grid-cols-2 lg:gap-14"
    >
      <div className={`relative ${flip ? "lg:order-2" : ""}`}>
        <div className="overflow-hidden rounded-[28px] shadow-sm">
          <img
            src={unsplash(item.image, 1000)}
            alt={item.imageAlt}
            loading="lazy"
            onError={handleImgError}
            className="h-64 w-full object-cover transition-transform duration-700 hover:scale-105 sm:h-80"
          />
        </div>
        <span className="absolute -top-4 left-5 rounded-2xl bg-primary px-4 py-2 text-[15px] font-bold text-white shadow-md">
          Step {item.step}
        </span>
      </div>
      <div className={flip ? "lg:order-1" : ""}>
        <h3 className="text-2xl font-bold text-text sm:text-3xl">{item.title}</h3>
        <p className="mt-3 max-w-xl text-[14px] leading-7 text-mutedtext sm:text-[15px]">
          {item.description}
        </p>
        <ul className="mt-5 flex flex-col gap-2.5">
          {item.bullets.map((bullet) => (
            <li key={bullet} className="flex items-center gap-2.5 text-[13px] font-medium text-text">
              <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-success/10 text-success">
                <Check size={12} strokeWidth={3} />
              </span>
              {bullet}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

const HowSteps = () => {
  const ref = useRef(null);
  useReveal(ref);

  return (
    <section ref={ref} className="w-full bg-background px-5 py-12 sm:px-8 sm:py-16 lg:px-12 lg:py-20 xl:px-16">
      <div className="mx-auto w-full max-w-300">
        <div data-reveal className="flex flex-col items-center text-center">
          <Tags bgcolor="primarylight" tagText="The Journey" />
          <div className="flex flex-col items-center gap-mid sm:flex-row sm:flex-wrap sm:justify-center">
            <BlackHeading text="Five Steps To" />
            <BlueHeading text="Take Off" />
          </div>
          <div className="max-w-2xl">
            <Description text="Follow the path thousands of students already walked — at your own pace." />
          </div>
        </div>
        <div className="mt-12 flex flex-col gap-14 sm:mt-16 lg:gap-20">
          {HOW_STEPS_DETAIL.map((item, index) => (
            <StepRow key={item.step} item={item} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowSteps;
