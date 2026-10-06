import React from "react";
import {
  Intro,
  Cards,
  Deadline,
  LearningCorner,
  PopularPrograms,
} from "../ui/dashboard/dashboardhome/dashboardHomeLayout";
import Review from "../constants/review";

const Home = () => {
  return (
    <div className="flex flex-col gap-10">
      <Intro />
      <Cards />
      <Deadline />
      <LearningCorner />
      <PopularPrograms />
      <Review />
    </div>
  );
};

export default Home;
