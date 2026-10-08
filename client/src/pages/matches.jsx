import React from "react";
import Review from "../constants/review";
import MatchesHome from "../ui/dashboard/matches/matchesHome";

const Matches = () => {
  return (
    <div className="flex flex-col gap-10">
      <MatchesHome />
      <Review />
    </div>
  );
};

export default Matches;
