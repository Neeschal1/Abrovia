import React, { useRef } from "react";
import { Compass, Eye, HeartHandshake } from "lucide-react";
import {
  BlackHeading,
  BlueHeading,
  Description,
  Tags,
} from "../../components/componentsLayout";
import { useReveal } from "../home/animations/useReveal";
import { handleImgError, unsplash } from "../home/animations/images";

const PILLARS = [
  {
    icon: Compass,
    tint: "bg-primarylight text-primary",
    title: "Our Mission",
    description:
      "Make studying abroad transparent and affordable for every Nepali student — real prices, real portals, real guidance.",
  },
  {
    icon: Eye,
    tint: "bg-tertiary text-secondarydark",
    title: "Our Vision",
    description:
      "A world where your postcode never decides your education. Talent gets matched, funded and flown — fairly.",
  },
  {
    icon: HeartHandshake,
    tint: "bg-[#E9FAF3] text-success",
    title: "Our Promise",
    description:
      "No fake colleges, no hidden charges, no ghosting. If we wouldn't send our own sibling there, we won't list it.",
  },
];

const AboutStory = () => {
  const ref = useRef(null);
  useReveal(ref);

  return (
    <section ref={ref} className="w-full bg-background px-5 py-12 sm:px-8 sm:py-16 lg:px-12 lg:py-20 xl:px-16">
      <div className="mx-auto w-full max-w-[1600px]">
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
          <div data-reveal className="group relative overflow-hidden rounded-[28px] shadow-sm">
            <img
              src={unsplash("photo-1521791136064-7986c2920216", 1000)}
              alt="Handshake sealing a partnership"
              loading="lazy"
              onError={handleImgError}
              className="h-72 w-full object-cover transition-transform duration-700 group-hover:scale-105 sm:h-96"
            />
            <div className="absolute inset-0 bg-linear-to-t from-black/60 via-transparent to-transparent" />
            <div className="absolute bottom-5 left-5 right-5 flex flex-wrap gap-2">
              {["Student-first", "Data-verified", "Human-backed"].map((chip) => (
                <span
                  key={chip}
                  className="rounded-full bg-white/90 px-3 py-1.5 text-[11px] font-semibold text-primary backdrop-blur-sm"
                >
                  {chip}
                </span>
              ))}
            </div>
          </div>
          <div data-reveal data-delay="0.12">
            <Tags bgcolor="primarylight" tagText="Our Story" />
            <BlackHeading text="It Started With" />
            <BlueHeading text="A Wrong Invoice" />
            <div className="mt-4 max-w-xl">
              <Description text="A friend paid three times the real tuition because nobody showed him the actual fee page. That week, Abrovia was born — a single place where every university shows its true cost in dollars and rupees, its real deadlines, and its official application portal." />
            </div>
            <div className="mt-4 max-w-xl">
              <Description text="Today we track 300+ universities across 40+ countries, and every feature — from Matches to NPR pricing — exists to stop that story repeating." />
            </div>
          </div>
        </div>
        <div className="mt-10 grid grid-cols-1 gap-5 sm:mt-12 sm:grid-cols-3 sm:gap-6">
          {PILLARS.map((pillar, index) => (
            <div
              key={pillar.title}
              data-reveal
              data-delay={(index % 3) * 0.1}
              className="rounded-3xl border border-border bg-surface p-6 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-md sm:p-7"
            >
              <span className={`flex h-12 w-12 items-center justify-center rounded-2xl ${pillar.tint}`}>
                <pillar.icon size={22} />
              </span>
              <h3 className="mt-4 text-[16px] font-bold text-text">{pillar.title}</h3>
              <p className="mt-2 text-[13px] leading-6 text-mutedtext">{pillar.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AboutStory;
