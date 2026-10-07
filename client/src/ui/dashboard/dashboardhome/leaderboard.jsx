import React from "react";
import {
  ArrowRight,
  Crown,
  Flame,
  Medal,
  Trophy,
  TrendingUp,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

import {
  SmallDescription,
  SmallTextualButton,
  SubTitle,
} from "../../../components/componentsLayout";

const Leaderboard = () => {
  const navigate = useNavigate();

  const leaderboardUsers = [
    {
      rank: 1,
      name: "Aarav Sharma",
      username: "@aarav",
      points: 1240,
      level: "Global Scholar",
      avatar:
        "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=100&q=80",
    },
    {
      rank: 2,
      name: "Suman Karki",
      username: "@suman",
      points: 1180,
      level: "Global Scholar",
      avatar:
        "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=100&q=80",
    },
    {
      rank: 3,
      name: "Riya Thapa",
      username: "@riya",
      points: 1095,
      level: "University Hunter",
      avatar:
        "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=100&q=80",
    },
    {
      rank: 4,
      name: "Nischal Pokharel",
      username: "@nischal",
      points: 1020,
      level: "University Hunter",
      avatar:
        "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=100&q=80",
      isCurrentUser: true,
    },
    {
      rank: 5,
      name: "Pratik Shrestha",
      username: "@pratik",
      points: 960,
      level: "Researcher",
      avatar:
        "https://images.unsplash.com/photo-1501196354995-cbb51c65aaea?auto=format&fit=crop&w=100&q=80",
    },
  ];

  const currentUser = leaderboardUsers.find(
    (user) => user.isCurrentUser
  );

  const pointsToNextRank =
    leaderboardUsers.find(
      (user) => user.rank === currentUser.rank - 1
    )?.points - currentUser.points;

  const getRankIcon = (rank) => {
    if (rank === 1) {
      return <Crown size={16} className="text-secondary" />;
    }

    if (rank === 2) {
      return <Medal size={16} className="text-mutedtext" />;
    }

    if (rank === 3) {
      return <Medal size={16} className="text-secondarydark" />;
    }

    return (
      <span className="text-xs font-semibold text-mutedtext">
        #{rank}
      </span>
    );
  };

  return (
    <section className="w-full rounded-2xl border border-border bg-surface p-5 shadow-sm sm:p-6">
      {/* Header */}
      <div className="flex w-full items-start justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primarylight text-primary">
              <Trophy size={16} />
            </div>

            <SubTitle text="Abrovia Leaderboard" />
          </div>

          <div className="flex -mt-4">
            <SmallDescription text="Complete your journey and climb the rankings" />
          </div>
        </div>

        <div className="mt-1">
          <SmallTextualButton
            reference="/dashboard/leaderboard"
            btnText="View All"
          />
        </div>
      </div>

      {/* Current user progress */}
      <div className="mt-5 rounded-xl border border-primary/15 bg-primarylight p-4">
        <div className="flex items-center justify-between gap-4">
          <div className="flex min-w-0 items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-full border-2 border-white bg-primary text-xs font-semibold text-white shadow-sm">
              {currentUser.avatar ? (
                <img
                  src={currentUser.avatar}
                  alt={currentUser.name}
                  className="h-full w-full object-cover"
                />
              ) : (
                currentUser.name.charAt(0)
              )}
            </div>

            <div className="min-w-0">
              <p className="truncate text-sm font-semibold text-text">
                You
              </p>

              <p className="text-[11px] text-mutedtext">
                Rank #{currentUser.rank} · {currentUser.points} points
              </p>
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-1.5 text-xs font-semibold text-success">
            <TrendingUp size={14} />
            <span>+120 this week</span>
          </div>
        </div>

        {/* Progress */}
        <div className="mt-4">
          <div className="mb-1.5 flex items-center justify-between">
            <span className="text-[10px] font-medium text-mutedtext">
              {pointsToNextRank} points to Rank #{currentUser.rank - 1}
            </span>

            <span className="text-[10px] font-semibold text-primary">
              {currentUser.points} pts
            </span>
          </div>

          <div className="h-1.5 overflow-hidden rounded-full bg-white">
            <div
              className="h-full rounded-full bg-primary transition-all duration-500"
              style={{
                width: `${Math.min(
                  (currentUser.points /
                    (currentUser.points + pointsToNextRank)) *
                    100,
                  100
                )}%`,
              }}
            />
          </div>
        </div>
      </div>

      {/* Top users */}
      <div className="mt-5 space-y-2">
        {leaderboardUsers.slice(0, 5).map((user) => (
          <div
            key={user.rank}
            className={`flex items-center gap-3 rounded-xl border px-3 py-3 transition-all duration-200 ${
              user.isCurrentUser
                ? "border-primary/20 bg-primarylight"
                : "border-transparent bg-background hover:border-border hover:bg-background/70"
            }`}
          >
            {/* Rank */}
            <div className="flex w-7 shrink-0 items-center justify-center">
              {getRankIcon(user.rank)}
            </div>

            {/* Avatar */}
            <div className="flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-full bg-primarylight text-xs font-semibold text-primary">
              {user.avatar ? (
                <img
                  src={user.avatar}
                  alt={user.name}
                  className="h-full w-full object-cover"
                />
              ) : (
                user.name.charAt(0)
              )}
            </div>

            {/* User info */}
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-2">
                <p className="truncate text-xs font-semibold text-text">
                  {user.isCurrentUser ? "You" : user.name}
                </p>

                {user.rank === 1 && (
                  <span className="hidden rounded-full bg-secondary/10 px-2 py-0.5 text-[9px] font-semibold text-secondarydark sm:inline">
                    Top Scholar
                  </span>
                )}
              </div>

              <p className="truncate text-[10px] text-mutedtext">
                {user.level}
              </p>
            </div>

            {/* Points */}
            <div className="flex shrink-0 items-center gap-1">
              <Flame size={13} className="text-secondary" />

              <span className="text-xs font-semibold text-text">
                {user.points.toLocaleString()}
              </span>

              <span className="hidden text-[9px] text-mutedtext sm:inline">
                pts
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Bottom CTA */}
      <button
        type="button"
        onClick={() => navigate("/dashboard/leaderboard")}
        className="mt-4 flex w-full cursor-pointer items-center justify-center gap-2 rounded-button border border-border bg-background px-4 py-2.5 text-xs font-semibold text-text transition-all duration-200 hover:border-primary/30 hover:bg-primarylight hover:text-primary"
      >
        <span>See Full Leaderboard</span>
        <ArrowRight size={14} />
      </button>
    </section>
  );
};

export default Leaderboard;