import React, { useRef } from "react";
import {
  BlackHeading,
  BlueHeading,
  Description,
  Tags,
} from "../../components/componentsLayout";
import { PRIVACY_SECTIONS } from "./privacyData";
import { useReveal } from "../home/animations/useReveal";

const PrivacySections = () => {
  const ref = useRef(null);
  useReveal(ref);

  return (
    <section ref={ref} className="w-full bg-background px-5 py-12 sm:px-8 sm:py-16 lg:px-12 lg:py-20 xl:px-16">
      <div className="mx-auto w-full max-w-[1600px]">
        <div data-reveal className="flex flex-col items-center text-center">
          <Tags bgcolor="primarylight" tagText="The Full Policy" />
          <div className="flex flex-col items-center gap-mid sm:flex-row sm:flex-wrap sm:justify-center">
            <BlackHeading text="Eight Promises," />
            <BlueHeading text="In Writing" />
          </div>
          <div className="max-w-2xl">
            <Description centeralign="center" text="Jump to any section — or read it all with a cup of chiya." />
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 sm:mt-12 lg:grid-cols-[0.85fr_1.5fr] lg:gap-12">
          <aside data-reveal className="lg:sticky lg:top-24 lg:self-start">
            <div className="rounded-3xl border border-border bg-surface p-5 shadow-sm sm:p-6">
              <p className="text-[13px] font-bold text-text">On this page</p>
              <nav className="mt-3 flex flex-col gap-1">
                {PRIVACY_SECTIONS.map((section, index) => (
                  <a
                    key={section.id}
                    href={`#privacy-${section.id}`}
                    className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-[13px] font-medium text-mutedtext transition hover:bg-primarylight hover:text-primary"
                  >
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primarylight text-[10px] font-bold text-primary">
                      {index + 1}
                    </span>
                    {section.title}
                  </a>
                ))}
              </nav>
            </div>
          </aside>

          <div className="flex flex-col gap-4">
            {PRIVACY_SECTIONS.map((section, index) => (
              <article
                key={section.id}
                id={`privacy-${section.id}`}
                data-reveal
                className="scroll-mt-24 rounded-3xl border border-border bg-surface p-6 shadow-sm transition-colors hover:border-primary/30 sm:p-7"
              >
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-primary text-[13px] font-bold text-white">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3 className="text-[17px] font-bold text-text sm:text-[18px]">
                    {section.title}
                  </h3>
                </div>
                <p className="mt-3 text-[13px] leading-7 text-mutedtext sm:text-[14px]">
                  {section.body}
                </p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default PrivacySections;
