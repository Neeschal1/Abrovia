import React from "react";
import {
  Hero,
  Stats,
  Destinations,
  TopUniversities,
  WhyAbrovia,
  HowItWorks,
  StudyFields,
  Testimonials,
  Faq,
  Blogs,
  CtaBanner,
  DashboardVision,
  Footer,
} from "../ui/home/homeLayout";

const Home = () => {
  return (
    <div className="flex flex-col items-center justify-center w-full">
      <Hero />
      <Stats />
      <Destinations />
      <TopUniversities />
      <DashboardVision />
      {/* <WhyAbrovia /> */}
      {/* <HowItWorks /> */}
      <Testimonials />
      <StudyFields />
      <Faq />
      <Blogs />
      <CtaBanner />
      <Footer />
    </div>
  );
};

export default Home;
