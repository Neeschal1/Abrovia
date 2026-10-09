import React, { useRef } from "react";
import { BadgeDollarSign, ShieldCheck, Sparkles, Users } from "lucide-react";
import { BlackHeading, BlueHeading, Description, Tags } from "../../components/componentsLayout";
import { useReveal } from "../home/animations/useReveal";
import { handleImgError, unsplash } from "../home/animations/images";

const VALUES = [
  { icon: ShieldCheck, title: "Honesty over hype", description: "If a deal looks too good, we say so — with numbers." },
  { icon: BadgeDollarSign, title: "Rupee-first clarity", description: "Every fee translated before you commit a paisa." },
  { icon: Users, title: "Students before margins", description: "Free plan forever. Pro exists to unlock, never to gatekeep basics." },
  { icon: Sparkles, title: "Craft in details", description: "Deadlines, portals, galleries — verified, then verified again." },
];

const AboutValues = () => {
  const ref = useRef(null);
  useReveal(ref);

  return (
    <section ref={ref} className="w-full bg-primarylight px-5 py-12 sm:px-8 sm:py-16 lg:px-12 lg:py-20 xl:px-16">
      <div className="mx-auto w-full max-w-[1600px]">
        <div data-reveal className="flex flex-col items-start text-center">
          <Tags bgcolor="background" tagText="What We Stand For" />
          <div className="flex flex-col items-center gap-mid sm:flex-row sm:flex-wrap sm:justify-center">
            <BlackHeading text="Values We" />
            <BlueHeading text="Refuse To Bend" />
          </div>
          <div className="max-w-2xl">
            <Description text="Four rules behind every pixel and every listing on Abrovia." />
          </div>
        </div>

        <div data-reveal className="group relative mt-10 overflow-hidden rounded-[28px] shadow-sm sm:mt-12">
          <img
            src={unsplash("photo-1541339907198-e08756dedf3f", 1400)}
            alt="University hall at dusk"
            loading="lazy"
            onError={handleImgError}
            className="h-64 w-full object-cover transition-transform duration-700 group-hover:scale-105 sm:h-80"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/35 to-transparent" />
          <div className="absolute inset-0 flex flex-col justify-center p-6 sm:p-10">
            <p className="max-w-xl text-xl font-bold leading-snug text-white sm:text-3xl">
              “If we wouldn&apos;t send our own sibling there, we won&apos;t list it.”
            </p>
            <p className="mt-2 text-[12px] font-medium text-white/75">
              — The Abrovia listing rule, pinned on our wall
            </p>
          </div>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-7">
          {VALUES.map((value, index) => (
            <div
              key={value.title}
              data-reveal
              data-delay={(index % 4) * 0.1}
              className="rounded-3xl border border-border bg-surface p-6 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-md"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-primarylight text-primary">
                <value.icon size={20} />
              </span>
              <h3 className="mt-3 text-[15px] font-bold text-text">{value.title}</h3>
              <p className="mt-1.5 text-[13px] leading-6 text-mutedtext">{value.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AboutValues;
