import React, { useRef } from "react";
import Navbar from "../../constants/navbar";
import { FileCheck2 } from "lucide-react";
import {
  BlackHeading,
  BlueHeading,
  Description,
  PrimaryButton,
  Tags,
} from "../../components/componentsLayout";
import { useReveal } from "../home/animations/useReveal";
import { handleImgError, unsplash } from "../home/animations/images";

const TermsHero = () => {
  const ref = useRef(null);
  useReveal(ref);

  return (
    <section ref={ref} className="relative w-full overflow-hidden bg-background">
      <Navbar />
      <div className="pointer-events-none absolute -right-32 top-20 h-105 w-105 rounded-full bg-tertiary/70 blur-3xl" />
      <div className="relative mx-auto w-full max-w-[1600px] px-5 py-12 sm:px-8 sm:py-16 lg:px-12 lg:py-20 xl:px-16">
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
          <div data-reveal className="text-center lg:text-left">
            <p className="text-[12px] font-medium text-mutedtext">
              Home <span className="mx-1 text-primary">/</span> Terms and Conditions
            </p>
            <div className="mt-3">
              <Tags bgcolor="primarylight" tagText="Terms and Conditions" />
            </div>
            <BlackHeading text="Fair Rules," />
            <BlueHeading text="Plain Words" />
            <div className="mx-auto mt-4 max-w-xl lg:mx-0">
              <Description text="The agreement between you and Abrovia — written to be read, not skipped. Eight short sections, zero legal fog." />
            </div>
            <div className="mx-auto mt-8 flex max-w-xs flex-col gap-3 sm:flex-row lg:mx-0">
              <PrimaryButton btnText="Accept & Explore" navPath="/authentication" />
            </div>
          </div>
          <div data-reveal data-delay="0.15" className="group relative overflow-hidden rounded-[28px] shadow-sm">
            <img
              src={unsplash("photo-1450101499163-c8848c66ca85", 1000)}
              alt="Signing an agreement with a pen"
              loading="lazy"
              onError={handleImgError}
              className="h-72 w-full object-cover transition-transform duration-700 group-hover:scale-105 sm:h-96"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent" />
            <div className="absolute bottom-5 left-5 right-5 flex items-center gap-3">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-white/95 text-primary shadow-md">
                <FileCheck2 size={20} />
              </span>
              <p className="text-[13px] font-semibold leading-5 text-white">
                Using Abrovia means agreeing to these terms — fair both ways.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TermsHero;
