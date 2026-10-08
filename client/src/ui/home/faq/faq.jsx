import React, { useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { MessageCircle, Minus, Plus } from "lucide-react";
import {
  BlackHeading,
  BlueHeading,
  Description,
  Tags,
} from "../../../components/componentsLayout";
import { FAQ_ITEMS } from "./faqData";
import { useReveal } from "../animations/useReveal";
import { handleImgError, unsplash } from "../animations/images";

const FaqItem = ({ item, open, onToggle, index }) => (
  <div
    data-reveal
    data-delay={Math.min(index * 0.08, 0.4)}
    className={`overflow-hidden rounded-2xl border bg-surface shadow-sm transition-all duration-300 ${
      open ? "border-primary/40 shadow-md" : "border-border hover:border-primary/30"
    }`}
  >
    <button
      type="button"
      onClick={onToggle}
      aria-expanded={open}
      className="flex w-full cursor-pointer items-center gap-4 p-5 text-left sm:p-6"
    >
      <span
        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-[13px] font-bold transition-colors duration-300 ${
          open ? "bg-primary text-white" : "bg-primarylight text-primary"
        }`}
      >
        {String(index + 1).padStart(2, "0")}
      </span>
      <span className="flex-1 text-[14px] font-semibold text-text sm:text-[15px]">
        {item.question}
      </span>
      <span
        className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-all duration-300 ${
          open ? "rotate-180 bg-primary text-white" : "bg-primarylight text-primary"
        }`}
      >
        {open ? <Minus size={16} /> : <Plus size={16} />}
      </span>
    </button>
    <div
      className={`grid transition-all duration-300 ${
        open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
      }`}
    >
      <div className="overflow-hidden">
        <p className="px-5 pb-5 pl-[4.25rem] text-[13px] leading-6 text-mutedtext sm:px-6 sm:pb-6 sm:pl-[4.75rem]">
          {item.answer}
        </p>
      </div>
    </div>
  </div>
);

const Faq = () => {
  const navigate = useNavigate();
  const ref = useRef(null);
  useReveal(ref);
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section
      ref={ref}
      className="relative w-full overflow-hidden bg-background px-5 py-12 sm:px-8 sm:py-16 lg:px-12 lg:py-20 xl:px-16"
    >
      <div className="relative z-10 mx-auto w-full max-w-[1600px]">
        <div data-reveal className="flex flex-col items-center text-center lg:items-start lg:text-left">
          <Tags tagText="FAQ" />
          <div className="flex flex-col items-center gap-mid sm:flex-row sm:flex-wrap sm:justify-center lg:justify-start">
            <BlackHeading text="Questions?" />
            <BlueHeading text="Answered" />
          </div>
          <div className="max-w-2xl">
            <Description text="The doubts almost every Nepali applicant asks — cleared up in plain language." />
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:mt-12 lg:mt-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-10">
          {/* Sticky visual */}
          <div data-reveal className="lg:sticky lg:top-24 lg:self-start">
            <div className="group relative overflow-hidden rounded-3xl shadow-sm">
              <img
                src={unsplash("photo-1523240795612-9a054b0db644")}
                alt="Graduating students celebrating"
                loading="lazy"
                onError={handleImgError}
                className="h-64 w-full object-cover transition-transform duration-700 group-hover:scale-105 sm:h-80"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
              <div className="absolute bottom-5 left-5 right-5">
                <p className="text-xl font-bold leading-snug text-white sm:text-2xl">
                  9 out of 10 questions end with “just ask us”.
                </p>
                <p className="mt-1 text-[12px] text-white/80">
                  Counsellors reply within a day — free, no sales pitch.
                </p>
              </div>
            </div>
            <div className="mt-4 flex items-center gap-4 rounded-3xl border border-border bg-surface p-5 shadow-sm">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#25D366]/15 text-[#128C4B]">
                <MessageCircle size={22} />
              </span>
              <div className="min-w-0 flex-1">
                <p className="text-[14px] font-bold text-text">Still stuck?</p>
                <p className="truncate text-[12px] text-mutedtext">
                  Get a human answer on WhatsApp.
                </p>
              </div>
              <button
                type="button"
                onClick={() => navigate("/register")}
                className="h-11 shrink-0 cursor-pointer rounded-[20px] bg-primary px-5 text-[13px] font-semibold text-white transition hover:bg-primarydark"
              >
                Ask Free
              </button>
            </div>
          </div>

          {/* Accordion */}
          <div className="flex flex-col gap-3">
            {FAQ_ITEMS.map((item, index) => (
              <FaqItem
                key={item.question}
                item={item}
                index={index}
                open={openIndex === index}
                onToggle={() => setOpenIndex(openIndex === index ? -1 : index)}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Faq;
