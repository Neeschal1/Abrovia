import React from "react";
import {Intro, Cards, Deadline} from '../ui/dashboard/dashboardhome/dashboardHomeLayout'
import LearningCorner from "../ui/dashboard/dashboardhome/learningCorner";
import Review from "../constants/review";

const Home = () => {
  return (
    <div className="flex flex-col gap-10">
      <Intro />
      <Cards />
      <Deadline />
      <LearningCorner />
      <Deadline />
      <LearningCorner />
      <Deadline />
      <Review />
    </div>
  );
};

export default Home;
