import React, { useState } from "react";
import { ChevronDown } from "lucide-react";
import {
  BlackHeading,
  BlueHeading,
  Description,
  Tags,
} from "../../../components/componentsLayout";
import { FAQ_ITEMS } from "./faqData";

const FaqItem = ({ item, open, onToggle }) => (
  <div
    className={`overflow-hidden rounded-2xl border bg-surface shadow-sm transition-all duration-200 ${
      open ? "border-primary/40" : "border-border hover:border-primary/30"
    }`}
  >
    <button
      type="button"
      onClick={onToggle}
      aria-expanded={open}
      className="flex w-full cursor-pointer items-center justify-between gap-4 p-5 text-left sm:p-6"
    >
      <span className="text-[14px] font-semibold text-text sm:text-[15px]">
        {item.question}
      </span>
      <span
        className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-all duration-200 ${
          open ? "bg-primary text-white" : "bg-primarylight text-primary"
        }`}
      >
        <ChevronDown
          size={16}
          className={`transition-transform duration-200 ${open ? "rotate-180" : ""}`}
        />
      </span>
    </button>
    <div
      className={`grid transition-all duration-300 ${
        open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
      }`}
    >
      <div className="overflow-hidden">
        <p className="px-5 pb-5 text-[13px] leading-6 text-mutedtext sm:px-6 sm:pb-6">
          {item.answer}
        </p>
      </div>
    </div>
  </div>
);

const Faq = () => {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section className="relative w-full overflow-hidden bg-background px-5 py-12 sm:px-8 sm:py-16 lg:px-12 lg:py-20 xl:px-16">
      <div className="relative z-10 mx-auto w-full max-w-4xl">
        <div className="flex flex-col items-center text-center">
          <Tags tagText="FAQ" />
          <div className="flex flex-col items-center gap-mid sm:flex-row sm:flex-wrap sm:justify-center">
            <BlackHeading text="Questions?" />
            <BlueHeading text="Answered" />
          </div>
          <div className="max-w-2xl">
            <Description text="The doubts almost every Nepali applicant asks — cleared up in plain language." />
          </div>
        </div>
        <div className="mt-10 flex flex-col gap-3 sm:mt-12">
          {FAQ_ITEMS.map((item, index) => (
            <FaqItem
              key={item.question}
              item={item}
              open={openIndex === index}
              onToggle={() => setOpenIndex(openIndex === index ? -1 : index)}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Faq;
