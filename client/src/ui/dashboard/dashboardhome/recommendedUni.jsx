import React from "react";
import {
  ArrowRight,
  BadgeCheck,
  Lock,
  MapPin,
  Sparkles,
  Subtitles,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import {
  Description,
  SmallDescription,
  SmallTextualButton,
  SubTitle,
  TextualButton,
} from "../../../components/componentsLayout";

const RecommendedUniversities = ({ isPaidUser = false }) => {
  const navigate = useNavigate();

  const recommendedUniversities = [
    {
      id: 1,
      name: "University of Texas at Dallas",
      country: "USA",
      location: "Richardson, Texas, USA",
      image:
        "https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&w=500&q=80",
      match: 96,
      program: "M.S. Computer Science",
      tuition: 35000,
    },
    {
      id: 2,
      name: "Arizona State University",
      country: "USA",
      location: "Tempe, Arizona, USA",
      image:
        "https://images.unsplash.com/photo-1498243691581-b145c3f54a5a?auto=format&fit=crop&w=500&q=80",
      match: 92,
      program: "M.S. Software Engineering",
      tuition: 38000,
    },
    {
      id: 3,
      name: "Northeastern University",
      country: "USA",
      location: "Boston, Massachusetts, USA",
      image:
        "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&w=500&q=80",
      match: 89,
      program: "M.S. Artificial Intelligence",
      tuition: 42000,
    },
  ];
  if (!isPaidUser) {
    return (
      <section className="overflow-hidden rounded-2xl w-full border border-purple-200 bg-purple-50 shadow-sm">
        <div className="relative flex flex-col gap-4 overflow-hidden bg-linear-to-r from-purple-600 via-purple-500 to-primary p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5">
          <div className="absolute -right-10 -top-10 h-28 w-28 rounded-full bg-white/10 blur-2xl" />
          <div className="absolute -bottom-10 left-1/3 h-24 w-24 rounded-full bg-white/10 blur-2xl" />
          <div className="relative flex items-start gap-3">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/15 text-white backdrop-blur-sm">
              <Lock size={16} />
            </div>
            <div>
              <SubTitle color="white" text="Unlock Your University Matches" />
              <div className="flex -mt-4">
                <SmallDescription
                  color="white"
                  text="Our matching system analyzes your academic profile, preferred
                destination, field of study, budget, and other preferences to
                recommend universities that fit you best."
                />
              </div>
            </div>
          </div>
          <button
            type="button"
            onClick={() => navigate("/dashboard/matched-universities")}
            className="relative flex shrink-0 cursor-pointer items-center justify-center gap-2 self-start rounded-button bg-white px-4 py-2.5 text-xs font-semibold text-purple-600 shadow-sm transition-all duration-200 hover:bg-purple-50 sm:self-center"
          >
            <span>Subscribe to Get Access</span>
            <ArrowRight size={14} />
          </button>
        </div>
      </section>
    );
  }
  return (
    <section className="rounded-2xl border border-border bg-surface p-5 shadow-sm sm:p-6">
      <div className="flex items-start w-full justify-between gap-4">
        <div>
          <div className="flex items-center">
            <SubTitle text="Recommended Universities" />
          </div>
          <div className="flex -mt-4">
            <SmallDescription text="Universities matched to your profile" />
          </div>
        </div>
        <div className="mt-2">
          <SmallTextualButton reference="/dashboard/matches" btnText="View All" />
        </div>
      </div>
      <div className="mt-5 grid grid-cols-1 gap-3 lg:grid-cols-3">
        {recommendedUniversities.map((university) => (
          <button
            key={university.id}
            type="button"
            onClick={() => navigate(`/dashboard/universities/${university.id}`)}
            className="group cursor-pointer overflow-hidden rounded-xl border border-border bg-background text-left transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/30 hover:shadow-md"
          >
            <div className="relative h-32 overflow-hidden">
              <img
                src={university.image}
                alt={university.name}
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute right-2.5 top-2.5 flex items-center gap-1 rounded-full bg-white/90 px-2 py-1 text-[10px] font-semibold text-success backdrop-blur-sm">
                <BadgeCheck size={12} />
                {university.match}% Match
              </div>
            </div>
            <div className="p-3.5">
              <SubTitle text={university.name} />
              <div className="flex items-center gap-small">
                <MapPin size={14} />
                <div className="flex -mt-4">
                  <SmallDescription
                    color="text"
                    size={14}
                    text={university.location}
                  />
                </div>
              </div>
              <div className="flex -mt-2 flex-col">
                <SmallDescription
                  size={12}
                  text={`For: ${university.program}`}
                />
                <div className="flex -mt-4">
                  <SmallDescription
                    size={12}
                    text={`Estimated Tuition (per year): $${university.tuition} ≈ NRs. ${university.tuition*154.12}`}
                  />
                </div>
              </div>
            </div>
          </button>
        ))}
      </div>
    </section>
  );
};

export default RecommendedUniversities;
