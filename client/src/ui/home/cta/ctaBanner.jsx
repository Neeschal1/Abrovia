import React from "react";
import { useNavigate } from "react-router-dom";
import { ArrowRight, GraduationCap, ShieldCheck } from "lucide-react";

const CtaBanner = () => {
  const navigate = useNavigate();

  return (
    <section className="relative w-full overflow-hidden bg-background px-5 py-12 sm:px-8 sm:py-16 lg:px-12 lg:py-20 xl:px-16">
      <div className="relative z-10 mx-auto w-full max-w-[1600px]">
        <div className="relative overflow-hidden rounded-[28px] bg-gradient-to-r from-primary via-[#4a3df0] to-purple-600 px-6 py-12 shadow-sm sm:px-10 sm:py-14 lg:px-14">
          <div className="absolute -right-10 -top-14 h-44 w-44 rounded-full bg-white/15 blur-3xl" />
          <div className="absolute -bottom-16 left-1/4 h-40 w-40 rounded-full bg-secondary/30 blur-3xl" />
          <div className="relative grid items-center gap-8 lg:grid-cols-[1.2fr_0.8fr]">
            <div className="text-center lg:text-left">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-[10px] font-semibold uppercase tracking-wide text-white backdrop-blur-sm">
                <GraduationCap size={12} />
                Free Forever Plan
              </span>
              <h2 className="mt-3 text-3xl font-bold leading-tight text-white sm:text-4xl lg:text-[44px]">
                Your campus is waiting.
                <br />
                Start today.
              </h2>
              <p className="mx-auto mt-3 max-w-xl text-[13px] leading-6 text-white/85 sm:text-[14px] lg:mx-0">
                Join thousands of Nepali students shortlisting universities with
                live NPR pricing, verified portals and counsellor support.
              </p>
              <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row lg:justify-start">
                <button
                  type="button"
                  onClick={() => navigate("/register")}
                  className="group flex h-12 cursor-pointer items-center justify-center gap-2 rounded-[20px] bg-white px-7 text-[13px] font-bold text-primary shadow-sm transition hover:bg-primarylight"
                >
                  Create Free Account
                  <ArrowRight size={15} className="transition-transform duration-200 group-hover:translate-x-1" />
                </button>
                <button
                  type="button"
                  onClick={() => navigate("/login")}
                  className="flex h-12 cursor-pointer items-center justify-center rounded-[20px] border border-white/40 px-7 text-[13px] font-semibold text-white transition hover:bg-white/10"
                >
                  Log In
                </button>
              </div>
              <p className="mt-4 flex items-center justify-center gap-1.5 text-[11px] text-white/75 lg:justify-start">
                <ShieldCheck size={13} />
                No credit card · 2-minute setup · Cancel anytime
              </p>
            </div>
            <div className="grid grid-cols-2 gap-3">
              {[
                { value: "300+", label: "Universities" },
                { value: "40+", label: "Countries" },
                { value: "120+", label: "Fields" },
                { value: "4.9★", label: "Student rating" },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-2xl bg-white/12 p-4 text-center backdrop-blur-sm"
                >
                  <p className="text-2xl font-bold text-white">{stat.value}</p>
                  <p className="mt-1 text-[11px] font-medium text-white/75">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CtaBanner;
