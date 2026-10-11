import React, { useEffect, useState } from "react";
import { Send, Star, Trash2 } from "lucide-react";
import {
  NormalTags,
  PrimaryButton,
  SmallDescription,
  SubTitle,
} from "../components/componentsLayout";
import { deleteMyReview, getMyReview, submitReview } from "../services/review/reviewApi";
import { PROFILE_CHANGED_EVENT, getProfile } from "../utils/profile";

// Persisted locally once the user has a live review. Dashboard sections read
// this synchronously (no API round trip) to decide whether to mount at all.
const REVIEW_SUBMITTED_KEY = "abrovia-review-submitted";

export const hasSubmittedReview = () => {
  try {
    return localStorage.getItem(REVIEW_SUBMITTED_KEY) === "1";
  } catch {
    return false;
  }
};

const markSubmitted = () => {
  try {
    localStorage.setItem(REVIEW_SUBMITTED_KEY, "1");
  } catch {
    /* storage unavailable */
  }
};

const clearSubmitted = () => {
  try {
    localStorage.removeItem(REVIEW_SUBMITTED_KEY);
  } catch {
    /* storage unavailable */
  }
};

// Basic-detail check done purely in JS from the local profile cache — no
// profile API request. The server still validates on submit (400 fallback).
const hasBasicInfoLocal = () => {
  const p = getProfile();
  return Boolean(p.fullName?.trim() && p.email?.trim());
};

const StarsInput = ({ value, hover, onPick, onHover }) => (
  <div className="flex items-center justify-center gap-0.5 pb-4 h-full">
    {[1, 2, 3, 4, 5].map((star) => (
      <button
        key={star}
        type="button"
        aria-label={`Rate ${star} stars`}
        onClick={() => onPick(star)}
        onMouseEnter={() => onHover(star)}
        onMouseLeave={() => onHover(0)}
        className="cursor-pointer p-0.5 text-secondary transition-transform duration-150 hover:scale-110 focus:outline-none"
      >
        <Star
          size={22}
          strokeWidth={2}
          fill={star <= (hover || value) ? "currentColor" : "transparent"}
        />
      </button>
    ))}
    <div className="-mb-6">
      <NormalTags tagText={`${hover || value} ${(hover || value) === 1 ? "Star" : "Stars"}`} />
    </div>
  </div>
);

const Review = ({ allowManage = false }) => {
  const [rating, setRating] = useState(5);
  const [hoverRating, setHoverRating] = useState(0);
  const [review, setReview] = useState("");
  const [hasBasicInfo, setHasBasicInfo] = useState(hasBasicInfoLocal);
  const [myReview, setMyReview] = useState(null);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  // Non-settings sections never render anything once submitted.
  const [hidden] = useState(() => !allowManage && hasSubmittedReview());
  const [loading, setLoading] = useState(() => !(!allowManage && hasSubmittedReview()));

  useEffect(() => {
    if (hidden) return;
    let active = true;
    const load = async () => {
      const mine = await getMyReview();
      if (!active) return;
      if (mine.status === 200 && mine.data?.data) {
        setMyReview(mine.data.data);
        markSubmitted();
      }
      setHasBasicInfo(hasBasicInfoLocal());
      setLoading(false);
    };
    load();
    const syncBasic = () => setHasBasicInfo(hasBasicInfoLocal());
    window.addEventListener(PROFILE_CHANGED_EVENT, syncBasic);
    window.addEventListener("storage", syncBasic);
    return () => {
      active = false;
      window.removeEventListener(PROFILE_CHANGED_EVENT, syncBasic);
      window.removeEventListener("storage", syncBasic);
    };
  }, [hidden]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!review.trim() || busy) return;
    setBusy(true);
    setError("");
    const { status } = await submitReview(rating, review.trim());
    setBusy(false);
    if (status === 201) {
      markSubmitted();
      const mine = await getMyReview();
      if (mine.status === 200) setMyReview(mine.data.data);
      else setMyReview({ stars: rating, description: review.trim() });
      setReview("");
      setRating(5);
    } else if (status === 409) {
      markSubmitted();
      const mine = await getMyReview();
      if (mine.status === 200) setMyReview(mine.data.data);
    } else if (status === 400) {
      setError("Complete your basic profile info first, then review.");
    } else {
      setError("Could not submit. Check your connection and try again.");
    }
  };

  const handleDelete = async () => {
    setBusy(true);
    const { status } = await deleteMyReview();
    setBusy(false);
    if (status === 200 || status === 404) {
      setMyReview(null);
      clearSubmitted();
      setError("");
    } else {
      setError("Could not delete your review. Try again.");
    }
  };

  // Submitted reviews are managed from Settings only — dashboard sections
  // render nothing (and fired no API request thanks to the local flag).
  if (hidden || (!allowManage && myReview)) return null;

  return (
    <section
      id="reviewsSection"
      className="space-y-4 rounded-2xl border border-border bg-surface p-5 shadow-sm sm:p-6"
    >
      <div className="border-b border-border pb-3">
        <SubTitle text="Student Reviews" />
        <div className="flex w-full items-start -mt-5">
          <SmallDescription text="Share your experience with fellow students and applicants" />
        </div>
      </div>

      {loading ? (
        <div className="h-32 animate-pulse rounded-xl bg-background" />
      ) : myReview ? (
        <div className="rounded-xl border border-border bg-background p-4 sm:p-5">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-0.5 text-secondary">
              {[1, 2, 3, 4, 5].map((star) => (
                <Star
                  key={star}
                  size={16}
                  strokeWidth={2}
                  fill={star <= (myReview.stars || 0) ? "currentColor" : "transparent"}
                />
              ))}
            </div>
            <button
              type="button"
              onClick={handleDelete}
              disabled={busy}
              className="flex cursor-pointer items-center gap-1 text-[12px] font-medium text-mutedtext transition hover:text-error disabled:opacity-50"
            >
              <Trash2 size={13} />
              Delete
            </button>
          </div>
          <p className="mt-2 text-sm leading-7 text-text/80">
            {myReview.description || "—"}
          </p>
          <p className="mt-2 text-[12px] font-medium text-success">
            Thanks — your review is live. Delete it to write a new one.
          </p>
          {error && <p className="mt-2 text-[12px] font-medium text-error">{error}</p>}
        </div>
      ) : !hasBasicInfo ? (
        <div className="rounded-xl border border-dashed border-border bg-background p-6 text-center">
          <p className="text-sm font-semibold text-text">Add your basic info first</p>
          <p className="mx-auto mt-1 max-w-md text-[13px] leading-6 text-mutedtext">
            Reviews need a name behind them. Complete at least your name and email in your profile, then come back.
          </p>
          <div className="mt-4 flex justify-center">
            <PrimaryButton btnText="Complete Basic Info" navPath="/dashboard/profile" />
          </div>
        </div>
      ) : (
        <form
          onSubmit={handleSubmit}
          className="rounded-xl border border-border bg-background p-4 sm:p-5"
        >
          <div className="flex flex-col justify-between sm:flex-row sm:items-center">
            <SubTitle text="Your Rating:" />
            <div className="flex lg:flex-row lg:items-start lg:justify-between items-start flex-col justify-center gap-1.5">
              <StarsInput
                value={rating}
                hover={hoverRating}
                onPick={setRating}
                onHover={setHoverRating}
              />
            </div>
          </div>
          <div>
            <textarea
              required
              rows={3}
              value={review}
              onChange={(e) => setReview(e.target.value)}
              placeholder="Write your review here..."
              className="w-full resize-none rounded-xl border border-border bg-white p-3 text-s text-text outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/10 placeholder:text-mutedtext"
            />
          </div>
          {error && <p className="mt-2 text-[12px] font-medium text-error">{error}</p>}
          <div className="mt-3 flex items-center justify-between gap-3">
            <p className="hidden items-center gap-1.5 text-[12px] text-mutedtext sm:flex">
              <Send size={13} />
              One review per student
            </p>
            <div>
              <PrimaryButton btnText={busy ? "Submitting…" : "Submit"} />
            </div>
          </div>
        </form>
      )}
    </section>
  );
};

export default Review;
