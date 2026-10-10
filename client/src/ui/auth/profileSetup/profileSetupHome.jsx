import React, { useState } from "react";
import {
  Brand,
  PrimaryButton,
  SmallDescription,
} from "../../../components/componentsLayout";
import { useNavigate } from "react-router-dom";
import { getProfile, saveProfile } from "../../../utils/profile";
import {
  FormDescription,
  SETUP_STEPS,
  StepAcademic,
  StepGoals,
  StepPersonal,
} from "./profileSteps";
import ProfileData from "../../../services/profile/buildProfile";

const ProfileSetupHome = () => {
  const [currentStep, setCurrentStep] = useState(1);
  const [busy, setBusy] = useState(false);
  const [busyText, setBusyText] = useState("");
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
    if (busy || !validateCurrentStep()) {
      return;
    }

    if (currentStep < SETUP_STEPS.length) {
      // Show the loading section right after Continue is pressed while the
      // next step renders.
      setBusy(true);
      setBusyText("Loading next step…");
      requestAnimationFrame(() => {
        setTimeout(() => {
          setCurrentStep((prev) => prev + 1);
          setBusy(false);
          setBusyText("");
        }, 350);
      });
    }
  };

  const previousStep = () => {
    if (currentStep > 1) {
      setCurrentStep((prev) => prev - 1);
    }
  };

  const handleSubmit = async () => {
    if (busy) return;
    if (!validateCurrentStep()) return;
    setBusy(true);
    setBusyText("Creating your profile…");
    const base = getProfile();

    // Persist only what the user actually typed in this flow. Derived
    // copies (e.g. priority1 from destination, degree from education) used
    // to invent profile data the user never provided.
    saveProfile({
      ...base,
      fullName: formData.fullName.trim() || base.fullName,
      email: formData.email.trim() || base.email,
      phone: formData.phone.trim(),
      educationLevel: formData.education,
      gpa: formData.gpa.trim(),
      gradYear: formData.graduationYear,
      destination: formData.destination || base.destination,
      degreeToStudy: formData.degree,
      field: formData.field.trim(),
      fieldOfStudy: formData.field.trim(),
    });

    await ProfileData(formData)
    navigation('/dashboard')
  };

  const progress = (currentStep / SETUP_STEPS.length) * 100;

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
                {SETUP_STEPS.map((step) => (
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
            {busy ? (
              <div className="flex min-h-105 flex-col items-center justify-center gap-4">
                <span className="h-10 w-10 animate-spin rounded-full border-[3px] border-border border-t-primary" />
                <p className="text-[13px] font-medium text-mutedtext">
                  {busyText || "Loading…"}
                </p>
              </div>
            ) : (
              <>
                {currentStep === 1 && (
                  <StepPersonal formData={formData} updateField={updateField} />
                )}

                {currentStep === 2 && (
                  <StepAcademic formData={formData} updateField={updateField} />
                )}
                {currentStep === 3 && (
                  <StepGoals formData={formData} updateField={updateField} />
                )}
              </>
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

              {currentStep < SETUP_STEPS.length ? (
                <div>
                  <PrimaryButton
                    btnText={busy ? "Loading…" : "Continue"}
                    action={nextStep}
                    busy={busy}
                  />
                </div>
              ) : (
                <div>
                  <PrimaryButton
                    btnText={busy ? "Creating…" : "Complete Profile"}
                    action={handleSubmit}
                    busy={busy}
                  />
                </div>
              )}
            </div>
          </div>
        </div>
        <FormDescription />
      </div>
    </main>
  );
};

export default ProfileSetupHome;
