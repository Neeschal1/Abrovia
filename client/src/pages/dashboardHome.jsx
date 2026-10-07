import React from "react";
import {
  Intro,
  Cards,
  Deadline,
  LearningCorner,
  PopularPrograms,
  RecommendedUniversities,
  UpcomingDeadlines,
  WhatsAppCommunity,
} from "../ui/dashboard/dashboardhome/dashboardHomeLayout";
import Review from "../constants/review";
import Leaderboard from "../ui/dashboard/dashboardhome/leaderboard";

const Home = () => {
  return (
    <div className="flex flex-col gap-10">
      <Intro />
      <Cards />
      <UpcomingDeadlines />
      <WhatsAppCommunity />
      <Deadline />
      <RecommendedUniversities />
      <LearningCorner />
      <PopularPrograms />
      <Leaderboard />
      <Review />
    </div>
  );
};

export default Home;
