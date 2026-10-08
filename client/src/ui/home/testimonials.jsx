import React from "react";
import { Quote, Star } from "lucide-react";
import {
  BlackHeading,
  BlueHeading,
  Description,
  Tags,
} from "../../components/componentsLayout";
import { StudentReviews } from "../../constants/StudentReviews";

const Stars = ({ rating }) => (
  <div className="flex items-center gap-0.5 text-secondary">
    {[1, 2, 3, 4, 5].map((star) => (
      <Star
        key={star}
        size={13}
        strokeWidth={2}
        fill={star <= Math.round(rating) ? "currentColor" : "transparent"}
      />
    ))}
  </div>
);

const TestimonialCard = ({ review }) => (
  <div className="flex w-80 shrink-0 flex-col rounded-3xl border border-border bg-surface p-6 shadow-sm sm:w-96">
    <Quote size={22} className="text-primary/30" />
    <p className="mt-3 line-clamp-4 flex-1 text-[13px] leading-6 text-text/85">
      “{review.text}”
    </p>
    <div className="mt-4 flex items-center gap-2.5 border-t border-border pt-4">
      <img
        src={review.avatar}
        alt={review.name}
        loading="lazy"
        className="h-10 w-10 shrink-0 rounded-full object-cover ring-2 ring-primary/15"
      />
      <div className="min-w-0">
        <p className="truncate text-[13px] font-semibold text-text">{review.name}</p>
        <p className="truncate text-[11px] text-mutedtext">
          {review.program} · {review.country}
        </p>
      </div>
      <div className="ml-auto shrink-0">
        <Stars rating={review.rating} />
      </div>
    </div>
  </div>
);

const Testimonials = () => {
  const loop = [...StudentReviews, ...StudentReviews];

  return (
    <section className="relative w-full overflow-hidden bg-background px-5 py-12 sm:px-8 sm:py-16 lg:px-12 lg:py-20 xl:px-16">
      <div className="relative z-10 mx-auto w-full max-w-[1600px]">
        <div className="flex flex-col items-start text-center">
          <Tags bgcolor="primarylight" tagText="Student Stories" />
          <div className="flex flex-col items-center gap-mid sm:flex-row sm:flex-wrap sm:justify-center">
            <BlackHeading text="Loved By" />
            <BlueHeading text="Students" />
          </div>
          <div className="max-w-2xl">
            <Description text="Real students, real journeys — hover to pause and read how Abrovia shaped their path abroad." />
          </div>
        </div>
      </div>
      <div className="marquee-hover relative mt-10 overflow-hidden sm:mt-12">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 bg-gradient-to-r from-background to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 bg-gradient-to-l from-background to-transparent" />
        <div className="animate-marquee flex w-max gap-5 px-5">
          {loop.map((review, index) => (
            <TestimonialCard key={`${review.id}-${index}`} review={review} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
