import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getSavedUniversityIds } from "../../../utils/savedUniversities";
import { getAppliedUniversityIds } from "../../../utils/appliedUniversities";
import { computeCompletion, PROFILE_CHANGED_EVENT } from "../../../utils/profile";

const readStats = () => ({
  saved: getSavedUniversityIds().length,
  applied: getAppliedUniversityIds().length,
  profile: computeCompletion().percent,
});

const Cards = () => {
  const navigation = useNavigate();
  const [stats, setStats] = useState(readStats);

  useEffect(() => {
    const sync = () => setStats(readStats());
    window.addEventListener("saved-universities-changed", sync);
    window.addEventListener("applied-universities-changed", sync);
    window.addEventListener(PROFILE_CHANGED_EVENT, sync);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener("saved-universities-changed", sync);
      window.removeEventListener("applied-universities-changed", sync);
      window.removeEventListener(PROFILE_CHANGED_EVENT, sync);
      window.removeEventListener("storage", sync);
    };
  }, []);

  const CardDetails = [
    {
      id: 1,
      key: "Universities Saved",
      value: String(stats.saved),
      color: "var(--ab-primarylight)",
      navigateTo: "/dashboard/saved",
    },
    {
      id: 2,
      key: "Applications",
      value: String(stats.applied),
      color: "#FAD08D",
      navigateTo: "/dashboard/applications",
    },
    {
      id: 3,
      key: "Matched",
      value: "12",
      color: "#A3F3D2",
      navigateTo: "/dashboard/matches",
    },
    {
      id: 4,
      key: "Profile Completion",
      value: `${stats.profile}%`,
      color: "var(--ab-primarylight)",
      navigateTo: "/dashboard/profile",
    },
  ];

  const showProfileCard = stats.profile < 100;
  return (
    <div className={`grid grid-cols-2 gap-4 sm:grid-cols-2 ${showProfileCard ? "lg:grid-cols-4" : "lg:grid-cols-3"}`}>
      {CardDetails.filter((card) => card.id !== 4 || showProfileCard).map((card) => (
        <button
          key={card.id}
          onClick={() => navigation(`${card.navigateTo}`)}
          style={{ backgroundColor: card.color }}
          className="flex h-30 cursor-pointer hover:shadow-sm duration-150 w-full flex-col rounded-2xl p-5 "
        >
          <p className="text-sm font-medium text-mutedtext">{card.key}</p>

          <h2 className="mt-2 text-2xl font-semibold text-text">
            {card.value}
          </h2>
        </button>
      ))}
    </div>
  );
};

export default Cards;
