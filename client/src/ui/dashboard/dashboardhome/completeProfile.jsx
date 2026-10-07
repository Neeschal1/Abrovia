import React from "react";
import {
  UserRound,
  GraduationCap,
  MapPin,
  BookOpen,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";
import { SmallDescription, SubTitle } from "../../../components/texts";
import { PrimaryButton } from "../../../components/buttons";
const CompleteProfile = () => {
  const profileItems = [
    {
      label: "Personal Details",
      description: "Name, phone and basic information",
      completed: true,
      icon: UserRound,
    },
    {
      label: "Academic Profile",
      description: "Education, GPA and graduation year",
      completed: true,
      icon: GraduationCap,
    },
    {
      label: "Study Preferences",
      description: "Destination and preferred field",
      completed: false,
      icon: MapPin,
    },
    {
      label: "Program Preferences",
      description: "Degree, budget and preferred programs",
      completed: false,
      icon: BookOpen,
    },
  ];
  const completedCount = profileItems.filter((item) => item.completed).length;
  const progress = Math.round((completedCount / profileItems.length) * 100);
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
          <PrimaryButton navPath="/user-profile" btnText="Complete Profile" />
        </div>
      </div>
    </section>
  );
};
export default CompleteProfile;
