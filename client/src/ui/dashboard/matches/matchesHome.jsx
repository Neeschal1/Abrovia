import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Clock, Crown, LockKeyhole, MessageCircle, Sparkles } from "lucide-react";
import { UniversityDataStatic } from "../../../constants/UniversityDataStatic";
import { LearningCornerUniversityCard } from "../university/universityCard";
import { getProfile } from "../../../utils/profile";
import {
  ADMIN_WHATSAPP_URL,
  SUBSCRIPTION_CHANGED_EVENT,
  getSubscription,
  isPendingUser,
  isProUser,
  refreshSubscription,
} from "../../../utils/subscription";
import {
  getSavedUniversityIds,
  toggleSaveUniversity,
} from "../../../utils/savedUniversities";
import { usePrices } from "../../../utils/currency";
import {
  BorderedButton,
  Description,
  NormalTags,
  SmallDescription,
  SubTitle,
  Tags,
  Title,
} from "../../../components/componentsLayout";

const scoreUniversity = (u, profile) => {
  let score = 0;
  const priorities = [profile.priority1, profile.priority2, profile.priority3].filter(Boolean);

  // Destination fit — 40 max
  if (profile.destination && u.country === profile.destination) score += 40;
  else if (priorities.includes(u.country)) score += 25;
  else score += 10;

  // Budget fit — 30 max
  const budget = Number(profile.budget);
  if (Number.isFinite(budget) && budget > 0 && Number.isFinite(u.tuitionUSD)) {
    if (u.tuitionUSD <= budget) score += 30;
    else if (u.tuitionUSD <= budget * 1.2) score += 15;
    else score += 5;
  } else {
    score += 15;
  }

  // Field fit — 30 max
  const tokens = `${profile.fieldOfStudy || ""} ${profile.field || ""} ${profile.degreeToStudy || ""}`
    .toLowerCase()
    .split(/[^a-z]+/)
    .filter((t) => t.length > 3);
  if (tokens.length === 0) {
    score += 10;
  } else {
    const haystack = [...(u.programs || []), ...(u.domains || [])].join(" ").toLowerCase();
    const hits = tokens.filter((t) => haystack.includes(t)).length;
    score += Math.min(30, 10 + hits * 10);
  }

  return Math.min(100, Math.round(score));
};

const UpgradeWall = () => {
  const navigate = useNavigate();
  return (
    <section className="relative overflow-hidden rounded-2xl border border-purple-600/30 bg-gradient-to-br from-purple-600/15 via-surface to-surface p-8 text-center shadow-sm sm:p-12">
      <div className="absolute -right-10 -top-10 h-36 w-36 rounded-full bg-purple-600/25 blur-3xl" />
      <div className="absolute -bottom-10 -left-10 h-36 w-36 rounded-full bg-primary/15 blur-3xl" />
      <span className="relative mx-auto flex h-16 w-16 items-center justify-center rounded-3xl bg-gradient-to-r from-purple-600 to-purple-700 text-white shadow-md">
        <Crown size={28} />
      </span>
      <div className="relative mt-4 flex justify-center">
        <Tags tagText="Pro Feature" />
      </div>
      <h2 className="relative text-2xl font-bold text-text sm:text-3xl">
        Matches are <span className="text-purple-700">Pro-only</span>
      </h2>
      <p className="relative mx-auto mt-2 max-w-xl text-[13px] leading-6 text-mutedtext">
        Pro members get a ranked top-12 shortlist scored from their GPA, budget,
        destination and field — plus every future matching upgrade.
      </p>
      <div className="relative mt-5 flex flex-wrap justify-center gap-2">
        <button
          type="button"
          onClick={() => navigate("/dashboard/matches")}
          className="flex h-12 cursor-pointer items-center gap-2 rounded-[20px] bg-gradient-to-r from-purple-600 to-purple-700 px-7 text-[13px] font-bold text-white shadow-sm transition hover:opacity-90"
        >
          <LockKeyhole size={15} />
          Unlock with Pro
        </button>
        <BorderedButton btnText="Back to Universities" navPath="/dashboard/universities" />
      </div>
    </section>
  );
};

const MatchesHome = () => {
  const navigate = useNavigate();
  const { price, priceText } = usePrices();
  const [subscription, setSubscription] = useState(getSubscription);
  const [savedIds, setSavedIds] = useState(getSavedUniversityIds());
  const [profile] = useState(getProfile);

  useEffect(() => {
    const syncSub = () => setSubscription(getSubscription());
    const syncSaved = () => setSavedIds(getSavedUniversityIds());
    window.addEventListener(SUBSCRIPTION_CHANGED_EVENT, syncSub);
    window.addEventListener("saved-universities-changed", syncSaved);
    window.addEventListener("storage", syncSub);
    window.addEventListener("storage", syncSaved);
    refreshSubscription();
    return () => {
      window.removeEventListener(SUBSCRIPTION_CHANGED_EVENT, syncSub);
      window.removeEventListener("saved-universities-changed", syncSaved);
      window.removeEventListener("storage", syncSub);
      window.removeEventListener("storage", syncSaved);
    };
  }, []);

  const matches = useMemo(() => {
    if (!isProUser(subscription)) return [];
    return UniversityDataStatic.map((u) => ({
      ...u,
      computedMatch: scoreUniversity(u, profile),
    }))
      .sort(
        (a, b) =>
          b.computedMatch - a.computedMatch ||
          (b.rating ?? 0) - (a.rating ?? 0)
      )
      .slice(0, 12);
  }, [subscription.plan, profile]);

  if (isPendingUser(subscription)) {
    return (
      <section className="w-full">
        <div className="flex flex-col items-start gap-2">
          <Tags tagText="Matches" />
          <div className="flex flex-wrap items-center gap-2">
            <Title text="Your Top" />
            <span className="text-2xl font-bold text-primary">Matches :)</span>
          </div>
        </div>
        <div className="mt-6 flex flex-col items-center gap-3 rounded-2xl border border-secondary/40 bg-gradient-to-r from-secondary/10 via-surface to-surface p-8 text-center sm:p-10">
          <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-secondary text-white">
            <Clock size={26} />
          </span>
          <SubTitle text="Payment received — activation pending" />
          <p className="-mt-4 max-w-md text-[13px] leading-6 text-mutedtext">
            The admin is verifying your screenshot. Message on WhatsApp now for
            fast activation and your Matches will unlock right after.
          </p>
          <a
            href={ADMIN_WHATSAPP_URL}
            target="_blank"
            rel="noreferrer"
            className="flex h-12 cursor-pointer items-center gap-2 rounded-[20px] bg-[#25D366] px-7 text-[13px] font-bold text-white shadow-sm transition hover:opacity-90"
          >
            <MessageCircle size={16} />
            Message Admin on WhatsApp
          </a>
        </div>
      </section>
    );
  }

  if (!isProUser(subscription)) {
    return (
      <section className="w-full">
        <div className="flex flex-col items-start gap-2">
          <Tags tagText="Matches" />
          <div className="flex flex-wrap items-center gap-2">
            <Title text="Your Top" />
            <span className="text-2xl font-bold text-primary">Matches :)</span>
          </div>
          <div className="w-full lg:w-[80%]">
            <Description text="Personalised university picks, scored from your profile." />
          </div>
        </div>
        <div className="mt-6">
          <UpgradeWall />
        </div>
      </section>
    );
  }

  const profileReady =
    profile.destination || profile.budget || profile.fieldOfStudy || profile.field;

  return (
    <section className="w-full">
      <div className="flex flex-col items-start gap-2">
        <Tags tagText="Matches · Pro" />
        <div className="flex flex-wrap items-center gap-2">
          <Title text="Your Top" />
          <span className="text-2xl font-bold text-primary">Matches :)</span>
        </div>
        <div className="w-full lg:w-[80%]">
          <Description text="Scored from your destination, budget, GPA and field — tap any card for the full detail page." />
        </div>
        <div className="mt-1 flex flex-wrap gap-1.5">
          <NormalTags tagText="12 picks" />
          {profile.destination && <NormalTags tagText={profile.destination} />}
          {profile.fieldOfStudy && <NormalTags tagText={profile.fieldOfStudy} />}
        </div>
      </div>

      {!profileReady && (
        <div className="mt-5 flex flex-col gap-2 rounded-2xl border border-dashed border-border bg-surface p-5 sm:flex-row sm:items-center sm:justify-between">
          <p className="flex items-center gap-2 text-[13px] text-mutedtext">
            <Sparkles size={15} className="shrink-0 text-purple-700" />
            Your profile is empty — complete it for dramatically sharper matches.
          </p>
          <BorderedButton btnText="Complete Profile" navPath="/user-profile" />
        </div>
      )}

      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {matches.map((university) => (
          <LearningCornerUniversityCard
            key={university.id}
            university={{ ...university, matchScore: university.computedMatch }}
            saved={savedIds.includes(university.id)}
            onToggleSave={(id) => setSavedIds(toggleSaveUniversity(id))}
            onOpen={() => navigate(`/dashboard/universities/${university.id}`)}
            price={price}
            priceText={priceText}
          />
        ))}
      </div>

      <div className="mt-6 flex justify-center">
        <SmallDescription text="Scores blend destination fit, budget fit and field fit with your profile data." />
      </div>
    </section>
  );
};

export default MatchesHome;
