import React from "react";
import {Intro, Cards} from '../ui/dashboard/dashboardhome/dashboardHomeLayout'

const Home = () => {
  return (
    <div className="flex flex-col gap-large">
      <Intro />
      <Cards />
    </div>
  );
};

export default Home;
