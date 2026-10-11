import React, { useEffect, useState } from "react";
import {
  UserRound,
  GraduationCap,
  MapPin,
  BookOpen,
} from "lucide-react";
import { SmallDescription, SubTitle } from "../../../components/texts";
import { PrimaryButton } from "../../../components/buttons";
import { computeCompletion, PROFILE_CHANGED_EVENT } from "../../../utils/profile";

const SECTION_META = [
  {
    id: "basic",
    label: "Personal Details",
    description: "Name, phone and basic information",
    icon: UserRound,
  },
  {
    id: "academics",
    label: "Academic Profile",
    description: "Education, GPA and graduation year",
    icon: GraduationCap,
  },
  {
    id: "goal",
    label: "Study Preferences",
    description: "Destination and preferred field",
    icon: MapPin,
  },
  {
    id: "others",
    label: "Program Preferences",
    description: "Degree, budget and preferred programs",
    icon: BookOpen,
  },
];

const CompleteProfile = () => {
  const [completion, setCompletion] = useState(() => computeCompletion());

  useEffect(() => {
    const sync = () => setCompletion(computeCompletion());
    window.addEventListener(PROFILE_CHANGED_EVENT, sync);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener(PROFILE_CHANGED_EVENT, sync);
      window.removeEventListener("storage", sync);
    };
  }, []);

  const sectionById = Object.fromEntries(
    completion.sections.map((section) => [section.id, section])
  );
  const profileItems = SECTION_META.map((meta) => ({
    ...meta,
    completed: (sectionById[meta.id]?.percent ?? 0) === 100,
  }));
  const progress = completion.percent;
  const complete = progress === 100;

  // Fully complete profiles don't need the nudge at all.
  if (complete) return null;

  return (
    <section className="w-full rounded-2xl border border-border bg-surface p-5 shadow-sm">
      <div className="flex items-start justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <SubTitle text="Complete Your Profile" />
            <span className="rounded-full bg-secondary/10 px-2 py-0.5 text-[9px] font-semibold text-secondarydark">
              {progress}% Complete
            </span>
          </div>
          <div className="flex -mt-4">
            <SmallDescription
              text="Complete your profile to get better university matches and
            personalized recommendations."
            />
          </div>
        </div>
      </div>
      <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4">
        {profileItems.map((item) => (
          <div
            key={item.label}
            className={`flex items-center gap-2 rounded-xl px-3 py-2.5 ${
              item.completed ? "bg-success/10" : "bg-background"
            }`}
          >
            <item.icon
              size={16}
              className={item.completed ? "text-success" : "text-mutedtext"}
            />
            <div className="min-w-0">
              <p className="truncate text-[11px] font-semibold text-text">
                {item.label}
              </p>
              <p
                className={`text-[10px] font-medium ${
                  item.completed ? "text-success" : "text-mutedtext"
                }`}
              >
                {item.completed ? "Done" : "Pending"}
              </p>
            </div>
          </div>
        ))}
      </div>
      <div className="flex flex-row justify-between">
        <div className="mt-5 h-2 w-[90%] overflow-hidden rounded-full bg-primarylight">
          <div
            className="h-full rounded-full bg-primary transition-all duration-500"
            style={{ width: `${progress}%` }}
          />
        </div>
        <div className="flex -mt-1">
          <SmallDescription size={14} text={`${progress} completed`} />
        </div>
      </div>
      <div className="mt-5 flex flex-col gap-3 rounded-xl bg-primarylight p-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex -mt-4 flex-col">
          <SmallDescription
            size={16}
            color="text"
            text="Improve your university matches"
          />
          <div className="flex -mt-4">
            <SmallDescription text="Tell us more about your goals and preferences." />
          </div>
        </div>
        <div>
          <PrimaryButton
            navPath="/dashboard/profile"
            btnText={complete ? "View Profile" : "Complete Profile"}
          />
        </div>
      </div>
    </section>
  );
};
export default CompleteProfile;
