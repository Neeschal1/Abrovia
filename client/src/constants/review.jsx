import React, { useState } from "react";
import { Send, Star } from "lucide-react";
import {
  NormalTags,
  PrimaryButton,
  SmallDescription,
  SubTitle,
  Tags,
  Title,
} from "../components/componentsLayout";

const Review = () => {
  const [rating, setRating] = useState(5);
  const [hoverRating, setHoverRating] = useState(0);
  const [review, setReview] = useState("");

  const activeRating = hoverRating || rating;

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!review.trim()) return;

    console.log({
      rating,
      review,
    });

    setReview("");
    setRating(5);
  };

  return (
    <section
      id="reviewsSection"
      className="space-y-4 rounded-2xl border border-border bg-surface p-5 shadow-sm sm:p-6"
    >
      <div className="border-b border-border pb-3">
        <SubTitle text="Submit Your Review" />
        <div className="flex w-full items-start -mt-5">
          <SmallDescription text="Share your experience with fellow students and applicants" />
        </div>
      </div>

      <form
        onSubmit={handleSubmit}
        className="rounded-xl border border-border bg-background p-4 sm:p-5"
      >
        <div className="flex flex-col justify-between sm:flex-row sm:items-center">
          <SubTitle text="Your Rating:" />
          <div className="flex lg:flex-row lg:items-start lg:justify-between items-start flex-col justify-center gap-1.5">
            <div className="flex items-center justify-center gap-0.5 pb-4 h-full">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  type="button"
                  aria-label={`Rate ${star} stars`}
                  onClick={() => setRating(star)}
                  onMouseEnter={() => setHoverRating(star)}
                  onMouseLeave={() => setHoverRating(0)}
                  className="cursor-pointer p-0.5 text-secondary transition-transform duration-150 hover:scale-110 focus:outline-none"
                >
                  <Star
                    size={22}
                    strokeWidth={2}
                    fill={star <= activeRating ? "currentColor" : "transparent"}
                  />
                </button>
              ))}
              <div className="-mb-6">
                <NormalTags
                  tagText={`${activeRating} ${activeRating === 1 ? "Star" : "Stars"}`}
                />
              </div>
            </div>
          </div>
        </div>
        <div>
          <textarea
            required
            rows={3}
            value={review}
            onChange={(e) => setReview(e.target.value)}
            placeholder="Write your review here..."
            className="w-full resize-none rounded-xl border border-border bg-surface p-3 text-s text-text outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/10 placeholder:text-mutedtext"
          />
        </div>
        <div className="flex justify-end">
          <div>
            <PrimaryButton btnText="Submit" />
          </div>
        </div>
      </form>
    </section>
  );
};

export default Review;
