import React from "react";
import Navbar from "../../constants/navbar";
import HeroImage from "../../assets/images/heroGirl.png";

const Hero = () => {
  return (
    <section className="relative w-full h-screen overflow-hidden bg-background">
      <Navbar />

      <div className="pointer-events-none absolute -right-32 top-20 h-105 w-105 rounded-full bg-primarylight/60 blur-3xl" />

      <div className="pointer-events-none absolute -left-45 top-105 h-87.5 w-87.5 rounded-full bg-tertiary/70 blur-3xl" />

      <div className="relative mx-auto max-w-360 px-screen pb-0 pt-12 sm:pt-16 lg:px-12 lg:pt-20 xl:px-16">
        <div className="grid items-center gap-12 lg:grid-cols-[0.92fr_1.08fr] lg:gap-6 xl:gap-10">
          <div className="relative z-20 max-w-162.5">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-primarylight px-4 py-2 text-[11px] font-semibold text-primary sm:text-[12px]">
              <span className="flex h-5 w-5 items-center justify-center rounded-full bg-primary text-white">
                <svg
                  className="h-3 w-3"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path d="M22 10 12 5 2 10l10 5 10-5Z" />
                  <path d="M6 12v5c3 2 7 2 10 0v-5" />
                </svg>
              </span>

              <span>Study Abroad</span>

              <span className="text-primary/40">•</span>

              <span>Build Your Future</span>
            </div>

            <h1 className="max-w-162.5 text-[44px] font-bold leading-[1.04] tracking-[-2px] text-text sm:text-[54px] md:text-[62px] lg:text-[64px] xl:text-[72px]">
              Your Global
              <br />
              Education Goals
              <br />
              <span className="text-primary">Start Here</span>
            </h1>

            <p className="mt-7 max-w-142.5 text-[14px] font-regular leading-[1.8] text-mutedtext sm:text-[15px] md:text-[16px]">
              Discover the right universities, explore programs, understand
              admission requirements, find scholarships, and connect with
              trusted professionals — all in one place.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <button
                href="/universities"
                className="group cursor-pointer flex h-12 items-center justify-center gap-3 rounded-[20px] bg-primary px-7 text-[13px] font-semibold text-white shadow-sm transition-all duration-200 hover:bg-primarydark hover:shadow-md"
              >
                Signup
                <svg
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path d="M5 12h14" />
                  <path d="m13 6 6 6-6 6" />
                </svg>
              </button>
            </div>

            <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-3 text-[11px] font-medium text-mutedtext">
              <div className="flex items-center gap-2">
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-green-50 text-success">
                  ✓
                </span>
                Verified Universities
              </div>

              <div className="flex items-center gap-2">
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-primarylight text-primary">
                  ✓
                </span>
                Expert Guidance
              </div>
            </div>
          </div>

          <div className="relative min-h-full lg:min-h-152.5">
            <div className="absolute left-1/2 top-[8%] h-105 w-105 -translate-x-1/2 rounded-full bg-secondary sm:h-125 sm:w-125 lg:h-142.5 lg:w-142.5" />

            <div className="absolute bottom-[10%] left-[5%] h-32.5 w-32.5 rounded-full bg-secondary sm:h-42.5 sm:w-42.5" />

            {/* Orange decorative strokes */}

            <div className="absolute right-[15%] top-[8%] z-10 hidden rotate-25 sm:block">
              <span className="mb-2 block h-7 w-2 rounded-full bg-secondary" />
              <span className="ml-3 block h-5 w-2 rounded-full bg-secondary" />
              <span className="ml-5 block h-3 w-2 rounded-full bg-secondary" />
            </div>

            <div className="absolute bottom-0 left-1/2 z-10 w-[88%] max-w-140 h-screen -translate-x-1/2 sm:w-[78%] lg:w-[92%]">
              <img
                src={HeroImage}
                alt="Student planning to study abroad"
                className="h-screen w-full object-contain drop-shadow-[0_20px_30px_rgba(17,24,39,0.12)]"
              />
            </div>

            <div className="absolute right-0 top-[18%] z-20 hidden w-47.5 rounded-2xl bg-white p-4 shadow-[0_15px_45px_rgba(17,24,39,0.08)] sm:block lg:right-2.5 xl:right-0">
              <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-primarylight text-primary">
                <svg
                  className="h-5 w-5"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                >
                  <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                  <circle cx="9" cy="7" r="4" />
                  <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
                  <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                </svg>
              </div>

              <p className="text-[21px] font-bold text-text">50K+</p>

              <p className="mt-1 text-[11px] leading-normal text-mutedtext">
                Students building their global future
              </p>
            </div>

            <div className="absolute bottom-[25%] right-0 z-20 hidden w-52.5 rounded-2xl bg-white p-4 shadow-[0_15px_45px_rgba(17,24,39,0.08)] md:block lg:right-5 xl:right-0">
              <div className="flex gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#FFF4DF] text-secondary">
                  <svg
                    className="h-5 w-5"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                  >
                    <path d="M2 10 12 5l10 5-10 5L2 10Z" />
                    <path d="M6 12v5c3 2 9 2 12 0v-5" />
                    <path d="M22 10v6" />
                  </svg>
                </div>

                <div>
                  <p className="text-[13px] font-semibold text-text">
                    Expert Guidance
                  </p>

                  <p className="mt-1 text-[10px] leading-normal text-mutedtext">
                    From university selection to visa support
                  </p>
                </div>
              </div>
            </div>

            <div className="absolute bottom-[7%] left-[0%] z-20 hidden w-50 rounded-2xl border border-border bg-white p-4 shadow-[0_15px_45px_rgba(17,24,39,0.08)] sm:block lg:left-2.5">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#E9FAF3] text-success">
                  <svg
                    className="h-5 w-5"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                  >
                    <path d="M12 3 20 6v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6l8-3Z" />
                    <path d="m9 12 2 2 4-4" />
                  </svg>
                </div>

                <div>
                  <p className="text-[13px] font-semibold text-text">
                    Trusted & Verified
                  </p>

                  <p className="mt-1 text-[10px] text-mutedtext">
                    Genuine universities
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
