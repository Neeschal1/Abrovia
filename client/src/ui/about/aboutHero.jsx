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

const HERO_IMAGES = [
  { id: "photo-1562065320-2076f5c62760", alt: "Students on campus", span: "col-span-2 row-span-2 h-full min-h-64 sm:min-h-80" },
  { id: "photo-1522202176988-66273c2fd55f", alt: "Students planning together", span: "h-32 sm:h-40" },
  { id: "photo-1523240795612-9a054b0db644", alt: "Graduation celebration", span: "h-32 sm:h-40" },
];

const AboutHero = () => {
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
              Home <span className="mx-1 text-primary">/</span> About
            </p>
            <div className="mt-3">
              <Tags bgcolor="primarylight" tagText="About Abrovia" />
            </div>
            <BlackHeading text="Built In Butwal," />
            <BlueHeading text="For The World" />
            <div className="mx-auto mt-4 max-w-xl lg:mx-0">
              <Description text="We started Abrovia after watching too many bright Nepali students overpay, miss deadlines or trust the wrong consultancy. So we built the platform we wished existed." />
            </div>
            <div className="mx-auto mt-8 flex max-w-xs flex-col gap-3 sm:flex-row lg:mx-0">
              <PrimaryButton btnText="Join The Mission" navPath="/authentication" />
            </div>
          </div>
          <div data-reveal data-delay="0.15" className="grid grid-cols-2 gap-3 sm:gap-4">
            {HERO_IMAGES.map((img) => (
              <div key={img.id} className={`group overflow-hidden rounded-3xl shadow-sm ${img.span}`}>
                <img
                  src={unsplash(img.id, 800)}
                  alt={img.alt}
                  loading="lazy"
                  onError={handleImgError}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutHero;
