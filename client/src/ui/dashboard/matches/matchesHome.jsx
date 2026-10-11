import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Clock, Crown, LockKeyhole, MessageCircle } from "lucide-react";
import {
  ADMIN_WHATSAPP_URL,
  SUBSCRIPTION_CHANGED_EVENT,
  getSubscription,
  isPendingUser,
  isProUser,
  refreshSubscription,
} from "../../../utils/subscription";
import { getMatches } from "../../../services/matches/matchesApi";
import { matchImageFor, MatchImage, readMatchRecord } from "./matchShared";
import {
  BorderedButton,
  Description,
  SmallDescription,
  SubTitle,
  Tags,
  Title,
} from "../../../components/componentsLayout";

const MatchCard = ({ item }) => {
  const navigate = useNavigate();
  const uni = readMatchRecord(item.university);
  const tuition = Array.isArray(uni.tuition)
    ? uni.tuition.slice(0, 2).join(" · ")
    : uni.tuition || "";
  const open = () =>
    navigate(`/dashboard/matches/${item.id ?? item.index ?? 0}`, {
      state: { similarity: item.similarity_percent ?? null },
    });
  return (
    <article
      onClick={open}
      className="group flex h-full cursor-pointer flex-col overflow-hidden rounded-2xl border border-border bg-surface text-left shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/30 hover:shadow-md"
    >
      <div className="relative h-36 shrink-0 overflow-hidden bg-primarylight">
        <MatchImage
          src={uni.image || matchImageFor(item.id)}
          alt={uni.name}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <span className="absolute right-2.5 top-2.5 rounded-full bg-success px-2.5 py-1 text-[11px] font-bold text-white shadow-sm">
          {item.similarity_percent}% match
        </span>
      </div>
      <div className="flex flex-1 flex-col p-4">
        <h3 className="truncate text-[15px] font-bold text-text transition group-hover:text-primary">
          {uni.name}
        </h3>
        {uni.location && (
          <p className="mt-0.5 truncate text-[12px] text-mutedtext">
            {uni.location}
          </p>
        )}
        {uni.courses.length > 0 && (
          <p className="mt-2 line-clamp-2 text-[12px] leading-5 text-mutedtext">
            {uni.courses.slice(0, 3).join(" · ")}
          </p>
        )}
        {tuition ? (
          <p className="mt-1.5 truncate text-[12px] font-semibold text-text">
            {tuition}
          </p>
        ) : null}
        <div className="mt-3 flex gap-2">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              open();
            }}
            className="flex h-10 flex-1 items-center justify-center rounded-xl bg-primary px-4 text-[12px] font-semibold text-white transition hover:bg-primarydark"
          >
            View details
          </button>
          {uni.link ? (
            <a
              href={uni.link}
              target="_blank"
              rel="noreferrer"
              onClick={(e) => e.stopPropagation()}
              aria-label="Official page"
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-border text-mutedtext transition hover:border-primary hover:text-primary"
            >
              ↗
            </a>
          ) : null}
        </div>
      </div>
    </article>
  );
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
          onClick={() => navigate("/dashboard/matched-universities")}
          className="flex h-12 cursor-pointer items-center gap-2 rounded-[20px] bg-gradient-to-r from-purple-600 to-purple-700 px-7 text-[13px] font-bold text-white shadow-sm transition hover:opacity-90"
        >
          <LockKeyhole size={15} />
          Unlock with Pro
        </button>
        <BorderedButton
          btnText="Back to Universities"
          navPath="/dashboard/universities"
        />
      </div>
    </section>
  );
};

const MatchesHome = () => {
  const [subscription, setSubscription] = useState(getSubscription);
  const [results, setResults] = useState(null);
  const [notice, setNotice] = useState("");
  const [stretched, setStretched] = useState(false);

  useEffect(() => {
    const syncSub = () => setSubscription(getSubscription());
    window.addEventListener(SUBSCRIPTION_CHANGED_EVENT, syncSub);
    window.addEventListener("storage", syncSub);
    refreshSubscription();
    return () => {
      window.removeEventListener(SUBSCRIPTION_CHANGED_EVENT, syncSub);
      window.removeEventListener("storage", syncSub);
    };
  }, []);

  // Vector matches from the server (cosine similarity between the profile
  // description and every university description, above the bar).
  useEffect(() => {
    if (!isProUser(subscription)) return;
    let active = true;
    setResults(null);
    getMatches().then(({ status, data }) => {
      if (!active) return;
      if (status === 200) {
        setResults(data?.data || []);
        setStretched(Boolean(data?.stretched));
        setNotice(data?.stretched ? data?.message || "" : "");
      } else {
        setResults([]);
      }
    });
    return () => {
      active = false;
    };
  }, [subscription.plan]);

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

  return (
    <section className="w-full">
      <div className="flex flex-col items-start gap-2">
        <div className="flex flex-wrap items-center gap-2">
          <Title text="Your Top" />
          <span className="text-2xl font-bold text-primary">Matches :)</span>
        </div>
        <div className="w-full lg:w-full -mt-6">
          <SmallDescription text="Ranked by profile-to-university similarity — complete details included." />
        </div>
      </div>

      {stretched && results !== null && results.length > 0 && (
        <div className="mt-4 rounded-2xl border border-secondary/40 bg-secondary/10 p-4">
          <p className="text-[13px] leading-6 text-text">{notice}</p>
        </div>
      )}

      {results === null ? (
        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {[1, 2, 3].map((i) => (
            <div
              key={i}
              className="h-64 animate-pulse rounded-2xl border border-border bg-surface"
            />
          ))}
        </div>
      ) : results.length === 0 ? (
        <div className="mt-6 rounded-2xl border border-dashed border-border bg-surface p-10 text-center">
          <SubTitle text="No strong matches yet" />
          <div className="mx-auto mt-1 max-w-md">
            <Description text="No university clears the similarity bar for your current profile. Complete more of your profile — GPA, field, tests and goals sharpen the match." />
          </div>
          <div className="mt-4 flex justify-center">
            <BorderedButton
              btnText="Complete Profile"
              navPath="/dashboard/profile"
            />
          </div>
        </div>
      ) : (
        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {results.map((item) => (
            <MatchCard
              key={item.id ?? item.index ?? item.similarity_percent}
              item={item}
            />
          ))}
        </div>
      )}
    </section>
  );
};

export default MatchesHome;
