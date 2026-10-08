import React, { useState } from "react";
import {
  Brand,
  Description,
  PrimaryButton,
  SelectOption,
  SmallDescription,
  TextInputs,
  Title,
} from "../components/componentsLayout";
import { FieldofStudy } from "../constants/studyFields";
import { useNavigate } from "react-router-dom";

const steps = [
  {
    id: 1,
    title: "Personal Details",
    description: "Tell us a little about yourself.",
  },
  {
    id: 2,
    title: "Academic Profile",
    description: "Help us understand your academic background.",
  },
  {
    id: 3,
    title: "Study Preferences",
    description: "Tell us what you're looking for abroad.",
  },
];

const ProfileSetup = () => {
  const [currentStep, setCurrentStep] = useState(1);
  const usersOauthData = JSON.parse(localStorage.getItem("userData")) || {};
  const [error, setError] = useState("");

  const navigation = useNavigate()

  const [formData, setFormData] = useState({
    fullName: usersOauthData.fullName || "",
    email: usersOauthData.email || "",
    phone: "",
    education: "",
    gpa: "",
    graduationYear: "",
    destination: "",
    degree: "",
    field: "",
  });

  const validateCurrentStep = () => {
    if (currentStep === 1) {
      if (!formData.fullName.trim()) {
        setError("Please enter your full name.");
        return false;
      }

      if (!formData.email.trim()) {
        setError("Please enter your email address.");
        return false;
      }

      if (!formData.phone.trim()) {
        setError("Please enter your phone number.");
        return false;
      }
    }

    if (currentStep === 2) {
      if (!formData.education) {
        setError("Please select your current education.");
        return false;
      }

      if (!formData.gpa.trim()) {
        setError("Please enter your GPA or percentage.");
        return false;
      }

      if (!formData.graduationYear) {
        setError("Please select your expected graduation year.");
        return false;
      }
    }

    if (currentStep === 3) {
      if (!formData.destination) {
        setError("Please select your preferred destination.");
        return false;
      }

      if (!formData.degree) {
        setError("Please select your desired degree.");
        return false;
      }

      if (!formData.field.trim()) {
        setError("Please enter your field of study.");
        return false;
      }
    }

    setError("");
    return true;
  };

  const updateField = (field, value) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const nextStep = () => {
    if (!validateCurrentStep()) {
      return;
    }

    if (currentStep < steps.length) {
      setCurrentStep((prev) => prev + 1);
    }
  };

  const previousStep = () => {
    if (currentStep > 1) {
      setCurrentStep((prev) => prev - 1);
    }
  };

  const handleSubmit = () => {
    console.log("Submitted Data:", formData);
    navigation('/dashboard')
  };

  const progress = (currentStep / steps.length) * 100;

  return (
    <main className="flex min-h-screen w-full items-center justify-center bg-background px-4 py-8 sm:px-6 lg:px-8">
      <div className="w-full max-w-3xl">
        <div className="overflow-hidden rounded-3xl border border-border bg-surface shadow-[0_20px_60px_rgba(17,24,39,0.08)]">
          <div className="border-b border-border px-5 py-6 sm:px-8 sm:py-7 lg:px-10">
            <Brand />
            <div className="mt-7">
              <div className="h-2 w-full overflow-hidden rounded-full bg-primarylight">
                <div
                  className="h-full rounded-full bg-primary transition-all duration-500 ease-in-out"
                  style={{ width: `${progress}%` }}
                />
              </div>
              <div className="mt-3 flex justify-between">
                {steps.map((step) => (
                  <div
                    key={step.id}
                    className={`flex items-center gap-2 text-[11px] font-medium sm:text-xs ${
                      step.id <= currentStep ? "text-primary" : "text-mutedtext"
                    }`}
                  >
                    <span
                      className={`flex h-5 w-5 items-center justify-center rounded-full text-[10px] font-semibold ${
                        step.id < currentStep
                          ? "bg-primary text-white"
                          : step.id === currentStep
                            ? "bg-primarylight text-primary"
                            : "bg-background text-mutedtext"
                      }`}
                    >
                      {step.id < currentStep ? "✓" : step.id}
                    </span>

                    <span className="hidden sm:block">{step.title}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <div className="flex items-center justify-center mt-6">
            {error && <p className="text-xs font-medium text-error">{error}</p>}
          </div>
          <div className="min-h-105 px-5 py-7 sm:px-8 sm:py-9 lg:px-10">
            {currentStep === 1 && (
              <div className="animate-in fade-in duration-300">
                <StepHeader
                  title="Tell us about yourself"
                  description="We'll use these details to personalize your Abrovia experience."
                />
                <div className="mt-7 grid gap-5 sm:grid-cols-2">
                  <TextInputs
                    labelName="Full Name"
                    placeHolder="Enter your full name"
                    Value={formData.fullName}
                    changeEffect={(e) =>
                      updateField("fullName", e.target.value)
                    }
                  />
                  <TextInputs
                    labelName="Email Address"
                    placeHolder="you@example.com"
                    type="email"
                    Value={formData.email}
                    changeEffect={(e) => updateField("email", e.target.value)}
                  />
                  <TextInputs
                    labelName="Phone Number"
                    placeHolder="+977 98XXXXXXXX"
                    type="number"
                    Value={formData.phone}
                    changeEffect={(e) => updateField("phone", e.target.value)}
                  />
                </div>
              </div>
            )}

            {currentStep === 2 && (
              <div className="animate-in fade-in duration-300">
                <StepHeader
                  title="Your academic profile"
                  description="This helps Abrovia understand your academic background."
                />

                <div className="mt-7 grid gap-5 sm:grid-cols-2">
                  <SelectOption
                    label="Current Education"
                    value={formData.education}
                    onChange={(e) => updateField("education", e.target.value)}
                    options={["High School", "Bachelor's", "Master's", "Other"]}
                  />

                  <TextInputs
                    labelName="Current GPA / Percentage"
                    placeHolder="e.g. 3.5 or 75%"
                    Value={formData.gpa}
                    changeEffect={(e) => updateField("gpa", e.target.value)}
                  />

                  <SelectOption
                    label="Expected Graduation Year"
                    value={formData.graduationYear}
                    onChange={(e) =>
                      updateField("graduationYear", e.target.value)
                    }
                    options={["2026", "2027", "2028", "2029", "2030"]}
                  />
                </div>
              </div>
            )}
            {currentStep === 3 && (
              <div className="animate-in fade-in duration-300">
                <StepHeader
                  title="What are you looking for?"
                  description="Tell us about your study abroad goals."
                />

                <div className="mt-7 grid gap-5 sm:grid-cols-2">
                  <SelectOption
                    label="Preferred Destination"
                    value={formData.destination}
                    onChange={(e) => updateField("destination", e.target.value)}
                    options={[
                      "United States",
                      "Canada",
                      "Australia",
                      "United Kingdom",
                      "Germany",
                      "Ireland",
                      "Singapore",
                      "New Zealand",
                    ]}
                  />

                  <SelectOption
                    label="Degree"
                    value={formData.degree}
                    onChange={(e) => updateField("degree", e.target.value)}
                    options={["Bachelor's", "Master's", "PhD"]}
                  />

                  <SelectOption
                    label="Field of Study"
                    value={formData.degree}
                    onChange={(e) => updateField("degree", e.target.value)}
                    options={FieldofStudy}
                  />
                </div>
              </div>
            )}
          </div>
          <div className="flex items-center justify-between border-t border-border px-5 py-5 sm:px-8 lg:px-10">
            <div className="flex items-center flex-row justify-between w-full gap-3">
              <button
                type="button"
                onClick={previousStep}
                disabled={currentStep === 1}
                className={`cursor-pointer rounded-xl px-5 py-2.5 text-sm font-medium transition ${
                  currentStep === 1
                    ? "cursor-not-allowed text-gray-300"
                    : "text-mutedtext hover:bg-background hover:text-text"
                }`}
              >
                Back
              </button>

              {currentStep < steps.length ? (
                <div>
                  <PrimaryButton btnText="Continue" action={nextStep} />
                </div>
              ) : (
                <div>
                  <PrimaryButton
                    btnText="Complete Profile"
                    action={handleSubmit}
                  />
                </div>
              )}
            </div>
          </div>
        </div>
        <SmallDescription text="You can update these details anytime from your Abrovia profile." />
      </div>
    </main>
  );
};

const StepHeader = ({ title, description }) => (
  <div className="flex items-start flex-col justify-start">
    <Title text={title} />
    <div className="flex -mt-5">
      <SmallDescription text={description} />
    </div>
  </div>
);

export default ProfileSetup;
