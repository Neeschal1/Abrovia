import { useEffect, useMemo, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Quote, Star } from "lucide-react";
import { StudentReviews } from "../../../constants/StudentReviews";
import { SmallDescription, SubTitle, Tags } from "../../../components/componentsLayout";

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

const ReviewCard = ({ review }) => (
  <div className="flex h-full flex-col rounded-2xl bg-background p-4">
    <Quote size={20} className="text-primary/30" />
    <p className="mt-2 line-clamp-4 flex-1 text-[13px] leading-6 text-text/85">
      “{review.text}”
    </p>
    <div className="mt-3 flex items-center gap-2.5 border-t border-border pt-3">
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

/* Two reviews visible in a row; the track auto-slides one card at a time
   every 10 seconds, looping forever. Pauses on hover / touch. */
const Testimonials = ({ universityId = 1, universityName = "" }) => {
  const reviews = useMemo(() => {
    const start = Number(universityId || 1) % StudentReviews.length;
    return Array.from(
      { length: 6 },
      (_, i) => StudentReviews[(start + i) % StudentReviews.length]
    );
  }, [universityId]);

  const trackRef = useRef(null);
  const [paused, setPaused] = useState(false);
  const [active, setActive] = useState(0);

  const stepWidth = () => {
    const track = trackRef.current;
    const first = track?.firstElementChild;
    if (!track || !first) return 0;
    const gap = parseFloat(getComputedStyle(track).columnGap || "12");
    return first.getBoundingClientRect().width + gap;
  };

  const goNext = () => {
    const track = trackRef.current;
    if (!track) return;
    const max = track.scrollWidth - track.clientWidth - 8;
    if (track.scrollLeft >= max) {
      track.scrollTo({ left: 0, behavior: "smooth" });
    } else {
      track.scrollBy({ left: stepWidth(), behavior: "smooth" });
    }
  };

  const goPrev = () => {
    const track = trackRef.current;
    if (!track) return;
    if (track.scrollLeft <= 8) {
      track.scrollTo({ left: track.scrollWidth, behavior: "smooth" });
    } else {
      track.scrollBy({ left: -stepWidth(), behavior: "smooth" });
    }
  };

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(goNext, 10000);
    return () => clearInterval(timer);
  }, [paused, reviews]);

  const handleScroll = () => {
    const track = trackRef.current;
    if (!track) return;
    const step = stepWidth() || 1;
    setActive(Math.round(track.scrollLeft / step) % reviews.length);
  };

  return (
    <section className="rounded-2xl border border-border bg-surface p-5 shadow-sm sm:p-6">
      <div className="flex items-start justify-between gap-3">
        <div>
          <Tags tagText="Student Reviews" />
          <SubTitle text="What students say" />
          <div className="-mt-4">
            <SmallDescription
              text={
                universityName
                  ? `Nepali admits share how they shortlisted ${universityName}.`
                  : "Nepali admits share their shortlisting experience."
              }
            />
          </div>
        </div>
        <div className="flex shrink-0 items-center gap-1.5">
          <button
            type="button"
            onClick={goPrev}
            aria-label="Previous reviews"
            className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl border border-border text-mutedtext transition hover:border-primary hover:text-primary"
          >
            <ChevronLeft size={16} />
          </button>
          <button
            type="button"
            onClick={goNext}
            aria-label="Next reviews"
            className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl border border-border text-mutedtext transition hover:border-primary hover:text-primary"
          >
            <ChevronRight size={16} />
          </button>
        </div>
      </div>

      <div
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onTouchStart={() => setPaused(true)}
        onTouchEnd={() => setPaused(false)}
        className="mt-4"
      >
        <div
          ref={trackRef}
          onScroll={handleScroll}
          className="scrollbar-none flex snap-x snap-mandatory gap-3 overflow-x-auto scroll-smooth pb-1"
        >
          {reviews.map((review) => (
            <div
              key={review.id}
              className="w-full shrink-0 snap-start sm:w-[calc(50%-6px)]"
            >
              <ReviewCard review={review} />
            </div>
          ))}
        </div>
        <div className="mt-3 flex items-center justify-center gap-1.5">
          {reviews.map((review, i) => (
            <span
              key={review.id}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                i === active ? "w-6 bg-primary" : "w-1.5 bg-border"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
