import Navbar from "../../../constants/navbar";
import HeroCopy from "./heroCopy";
import HeroVisual from "./heroVisual";

const Hero = () => {
  return (
    <section className="relative min-h-screen w-full overflow-hidden bg-background">
      <Navbar />
      <div className="pointer-events-none absolute -right-32 top-20 h-105 w-105 rounded-full bg-primarylight/60 blur-3xl" />
      <div className="pointer-events-none absolute -left-45 top-105 h-87.5 w-87.5 rounded-full bg-tertiary/70 blur-3xl" />
      <div className="relative mx-auto w-full p-screen">
        <div className="grid items-center  lg:-mt-15 gap-12 lg:grid-cols-[0.92fr_1.08fr] lg:gap-6 xl:gap-10">
          <HeroCopy />
          <HeroVisual />
        </div>
      </div>
    </section>
  );
};

export default Hero;
