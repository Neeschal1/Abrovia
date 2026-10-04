import React from "react";
import {
  FileText,
  PiggyBank,
  Award,
  ChevronRight,
  ArrowRight,
} from "lucide-react";
import { SmallDescription, SmallTextualButton, SubTitle, TextualButton } from "../../../components/componentsLayout";

const LearningCorner = () => {
  const guides = [
    {
      id: 1,
      title: "How to write a strong SOP",
      description:
        "Step-by-step framework to structure your motivation letter for German & Australian universities.",
      icon: FileText,
      iconBg: "bg-primarylight",
      iconColor: "text-primary",
    },
    {
      id: 2,
      title: "Germany blocked account explained",
      description:
        "Requirements, providers like Expatrio and Fintiba, and transfer process from Nepal step-by-step.",
      icon: PiggyBank,
      iconBg: "bg-secondary/15",
      iconColor: "text-secondarydark",
    },
    {
      id: 3,
      title: "Scholarships for Nepali students",
      description:
        "Comprehensive list of DAAD, Australia Awards, and merit grants open for Nepalese applicants.",
      icon: Award,
      iconBg: "bg-primarylight",
      iconColor: "text-primary",
    },
  ];

  return (
    <div
      id="learning"
      className="space-y-4 rounded-2xl border border-border bg-surface p-5 shadow-sm sm:p-6"
    >
      {/* Header */}
      <div className="flex items-center justify-between gap-4">
        <div>
          <SubTitle text="Learning Corner" />
          <div className="flex items-start -mt-4">
            <SmallDescription text="Essential guides and visa information for international applicants" />
          </div>
        </div>

        {/* <button
          type="button"
          className="hidden shrink-0 cursor-pointer items-center gap-1 text-xs font-semibold text-primary transition hover:text-primarydark sm:flex"
        >
          <span>Browse all guides</span>
          <ArrowRight size={13} />
        </button> */}
        <SmallTextualButton btnText="Browse all guides" />
      </div>

      {/* Guides */}
      <div className="grid grid-cols-1 gap-4 pt-2 md:grid-cols-3">
        {guides.map((guide) => {
          const Icon = guide.icon;

          return (
            <div
              key={guide.id}
              className="group cursor-pointer rounded-xl border border-border bg-background/50 p-4 transition-all duration-200 hover:border-primary/40 hover:shadow-md"
            >
              {/* Icon */}
              <div
                className={`mb-3 flex h-9 w-9 items-center justify-center rounded-lg ${guide.iconBg} ${guide.iconColor} transition-all duration-200 group-hover:bg-primary group-hover:text-white`}
              >
                <Icon size={17} strokeWidth={2} />
              </div>

              {/* Title */}
              <h3 className="text-sm font-semibold text-text transition-colors group-hover:text-primary">
                {guide.title}
              </h3>

              {/* Description */}
              <p className="mt-1 line-clamp-2 text-[10px] leading-relaxed text-mutedtext sm:text-xs">
                {guide.description}
              </p>

              {/* Read Guide */}
              <div className="mt-3 flex items-center gap-1 text-xs font-semibold text-primary">
                <span>Read guide</span>

                <ChevronRight
                  size={12}
                  className="transition-transform duration-200 group-hover:translate-x-0.5"
                />
              </div>
            </div>
          );
        })}
      </div>

      {/* Mobile Browse Button */}
      <button
        type="button"
        className="flex w-full cursor-pointer items-center justify-center gap-1 rounded-xl bg-primarylight py-2.5 text-xs font-semibold text-primary transition hover:bg-primary hover:text-white sm:hidden"
      >
        <span>Browse all guides</span>
        <ArrowRight size={13} />
      </button>
    </div>
  );
};

export default LearningCorner;