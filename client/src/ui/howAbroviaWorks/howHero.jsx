import React, { useRef } from "react";
import Navbar from "../../constants/navbar";
import {
  BlackHeading,
  BlueHeading,
  Description,
  PrimaryButton,
  Tags,
} from "../../components/componentsLayout";
import { useReveal } from "../home/animations/useReveal";
import { handleImgError, unsplash } from "../home/animations/images";

const HowHero = () => {
  const ref = useRef(null);
  useReveal(ref);

  return (
    <section ref={ref} className="relative w-full overflow-hidden bg-background">
      <Navbar />
      <div className="pointer-events-none absolute -right-32 top-20 h-105 w-105 rounded-full bg-primarylight/60 blur-3xl" />
      <div className="pointer-events-none absolute -left-45 top-105 h-87.5 w-87.5 rounded-full bg-tertiary/70 blur-3xl" />
      <div className="relative mx-auto w-full max-w-[1600px] px-5 py-12 sm:px-8 sm:py-16 lg:px-12 lg:py-20 xl:px-16">
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
          <div data-reveal className="text-center lg:text-left">
            <p className="text-[12px] font-medium text-mutedtext">
              Home <span className="mx-1 text-primary">/</span> How Abrovia Works
            </p>
            <div className="mt-3">
              <Tags bgcolor="primarylight" tagText="How Abrovia Works" />
            </div>
            <BlackHeading text="From Confused" />
            <BlueHeading text="To Campus" />
            <div className="mx-auto mt-4 max-w-xl lg:mx-0">
              <Description text="Five guided steps carry you from a blank profile to a boarding pass — research, shortlists, applications, visa and take-off, all tracked in one dashboard." />
            </div>
            <div className="mx-auto mt-8 flex max-w-xs flex-col gap-3 sm:flex-row lg:mx-0">
              <PrimaryButton btnText="Start Free Today" navPath="/register" />
            </div>
          </div>
          <div data-reveal data-delay="0.15" className="relative">
            <div className="overflow-hidden rounded-[28px] shadow-sm">
              <img
                src={unsplash("photo-1522202176988-66273c2fd55f", 1200)}
                alt="Students planning their study abroad journey"
                loading="lazy"
                onError={handleImgError}
                className="h-72 w-full object-cover sm:h-96"
              />
            </div>
            <div className="absolute -bottom-5 left-5 flex items-center gap-3 rounded-2xl bg-surface p-4 shadow-[0_15px_45px_rgba(17,24,39,0.12)]">
              <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-primary text-lg font-bold text-white">
                5
              </span>
              <div>
                <p className="text-[14px] font-bold text-text">Guided steps</p>
                <p className="text-[11px] text-mutedtext">Profile to boarding pass</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowHero;
