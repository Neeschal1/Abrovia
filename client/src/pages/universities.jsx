import React from "react";
import Review from "../constants/review";
import UniversityCard from "../ui/dashboard/university/universityCard";

const Universities = () => {
  return (
    <div className="flex flex-col gap-10">
      <UniversityCard />
      <Review />
    </div>
  );
};

export default Universities;