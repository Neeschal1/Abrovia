import React from "react";
import {
  Intro,
  Cards,
  Spotlight,
  CountryMarquee,
  ScholarshipSpotlight,
  Deadline,
  LearningCorner,
  PopularPrograms,
  RecommendedUniversities,
  UpcomingDeadlines,
  WhatsAppCommunity,
} from "../ui/dashboard/dashboardhome/dashboardHomeLayout";
import Review from "../constants/review";
import Leaderboard from "../ui/dashboard/dashboardhome/leaderboard";
import CompleteProfile from "../ui/dashboard/dashboardhome/completeProfile";
import { usePreferences } from "../utils/preferences";

const Home = () => {
  const { prefs } = usePreferences();

  return (
    <div className="flex flex-col gap-10">
      <Intro />
      <Cards />
      <Spotlight />
      {/* <CountryMarquee /> */}
      {prefs.scholarshipAlerts && <ScholarshipSpotlight />}
      <RecommendedUniversities />
      <CompleteProfile />
      {prefs.deadlineReminders && <UpcomingDeadlines />}
      {/* <Deadline /> */}
      <WhatsAppCommunity />
      <LearningCorner />
      <RecommendedUniversities />
      <PopularPrograms />
      {/* <Leaderboard /> */}
      <Review />
    </div>
  );
};

export default Home;
