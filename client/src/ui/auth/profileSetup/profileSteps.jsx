import {
  Description,
  SelectOption,
  SmallDescription,
  TextInputs,
  Title,
} from "../../../components/componentsLayout";
import { FieldofStudy } from "../../../constants/studyFields";

export const SETUP_STEPS = [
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

export const GRADUATION_YEARS = ["2026", "2027", "2028", "2029", "2030"];

export const DESTINATIONS = [
  "United States",
  "Canada",
  "Australia",
  "United Kingdom",
  "Germany",
  "Ireland",
  "Singapore",
  "New Zealand",
];

const StepHeader = ({ title, description }) => (
  <div className="flex items-start flex-col justify-start">
    <Title text={title} />
    <div className="flex -mt-5">
      <SmallDescription text={description} />
    </div>
  </div>
);

export const StepPersonal = ({ formData, updateField }) => (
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
        changeEffect={(e) => updateField("fullName", e.target.value)}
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
);

export const StepAcademic = ({ formData, updateField }) => (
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
        onChange={(e) => updateField("graduationYear", e.target.value)}
        options={GRADUATION_YEARS}
      />
    </div>
  </div>
);

export const StepGoals = ({ formData, updateField }) => (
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
        options={DESTINATIONS}
      />

      <SelectOption
        label="Degree"
        value={formData.degree}
        onChange={(e) => updateField("degree", e.target.value)}
        options={["Bachelor's", "Master's", "PhD"]}
      />

      <SelectOption
        label="Field of Study"
        value={formData.field}
        onChange={(e) => updateField("field", e.target.value)}
        options={FieldofStudy}
      />
    </div>
  </div>
);

export const FormDescription = () => (
  <SmallDescription text="You can update these details anytime from your Abrovia profile." />
);
