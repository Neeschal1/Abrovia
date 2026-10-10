import React, { useEffect, useState } from "react";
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
import {
  SUBSCRIPTION_CHANGED_EVENT,
  getSubscription,
  isProUser,
  refreshSubscription,
} from "../utils/subscription";

const Home = () => {
  const { prefs } = usePreferences();
  const [subscription, setSubscription] = useState(getSubscription);

  useEffect(() => {
    const sync = () => setSubscription(getSubscription());
    window.addEventListener(SUBSCRIPTION_CHANGED_EVENT, sync);
    window.addEventListener("storage", sync);
    refreshSubscription();
    return () => {
      window.removeEventListener(SUBSCRIPTION_CHANGED_EVENT, sync);
      window.removeEventListener("storage", sync);
    };
  }, []);

  const isPaid = isProUser(subscription);

  return (
    <div className="flex flex-col gap-10">
      <Intro />
      <Cards />
      <Spotlight />
      {/* <CountryMarquee /> */}
      {prefs.scholarshipAlerts && <ScholarshipSpotlight />}
      <RecommendedUniversities isPaidUser={isPaid} />
      <CompleteProfile />
      {prefs.deadlineReminders && <UpcomingDeadlines />}
      {/* <Deadline /> */}
      <WhatsAppCommunity />
      <LearningCorner />
      <RecommendedUniversities isPaidUser={isPaid} />
      <PopularPrograms />
      {/* <Leaderboard /> */}
      <Review />
    </div>
  );
};

export default Home;
