import React, { useRef } from "react";
import Navbar from "../../constants/navbar";
import { ShieldCheck } from "lucide-react";
import {
  BlackHeading,
  BlueHeading,
  Description,
  Tags,
} from "../../components/componentsLayout";
import { useReveal } from "../home/animations/useReveal";
import { handleImgError, unsplash } from "../home/animations/images";

const PrivacyHero = () => {
  const ref = useRef(null);
  useReveal(ref);

  return (
    <section ref={ref} className="relative w-full overflow-hidden bg-background">
      <Navbar />
      <div className="pointer-events-none absolute -right-32 top-20 h-105 w-105 rounded-full blur-3xl" />
      <div className="relative mx-auto w-full max-w-[1600px] px-5 py-12 sm:px-8 sm:py-16 lg:px-12 lg:py-20 xl:px-16">
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
          <div data-reveal className="text-center lg:text-left">
            <p className="text-[12px] font-medium text-mutedtext">
              Home <span className="mx-1 text-primary">/</span> Privacy Policy
            </p>
            <div className="mt-3">
              <Tags bgcolor="primarylight" tagText="Privacy Policy" />
            </div>
            <BlackHeading text="Your Data," />
            <BlueHeading text="Your Rules" />
            <div className="mx-auto mt-4 max-w-xl lg:mx-0">
              <Description centeralign="center" text="Plain-language privacy: what we collect, why we need it, and the controls sitting in your Settings right now." />
            </div>
            <div className="mx-auto mt-6 flex max-w-xs items-center gap-3 rounded-2xl border border-border bg-surface p-4 sm:max-w-sm lg:mx-0">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#E9FAF3] text-success">
                <ShieldCheck size={20} />
              </span>
              <p className="text-left text-[12px] leading-5 text-mutedtext">
                <span className="font-bold text-text">Local-first:</span> most of your
                data never leaves your own browser.
              </p>
            </div>
          </div>
          <div data-reveal data-delay="0.15" className="group relative overflow-hidden rounded-[28px] shadow-sm">
            <img
              src={unsplash("photo-1563013544-824ae1b704d3", 1000)}
              alt="Digital padlock representing data protection"
              loading="lazy"
              onError={handleImgError}
              className="h-72 w-full object-cover transition-transform duration-700 group-hover:scale-105 sm:h-96"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent" />
            <p className="absolute bottom-5 left-5 right-5 text-lg font-bold leading-snug text-white sm:text-xl">
              We sell features, never personal data.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PrivacyHero;
