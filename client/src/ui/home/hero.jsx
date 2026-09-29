import React from "react";
import HeroImg from "../../assets/images/hero.jpg"; 
import Navbar from "../../constants/navbar";

const Hero = () => {
  return (
    <section className="relative min-h-screen w-full bg-text text-surface flex flex-col justify-between font-sans overflow-hidden">
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat z-0 transform scale-105 transition-transform duration-1000"
        style={{
          backgroundImage: `url(${HeroImg})`
        }}
      />
      <Navbar />
    </section>
  );
};

export default Hero;