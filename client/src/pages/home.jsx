import React from "react";
import { Hero, Stats, Blogs, Destinations, StudyFields, WhyAbrovia } from "../ui/home/homeLayout";
import Footer from "../constants/footer";

const Home = () => {
  return (
    <div className="flex flex-col items-center justify-center w-full">
      <Hero />
      <Stats />
      <Destinations />
      <WhyAbrovia />
      <StudyFields />
      <Blogs />
      <Footer />
    </div>
  );
};

export default Home;
