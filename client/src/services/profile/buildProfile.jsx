import axios from "axios";
import api from "../../constants/api";
import { API } from "../../constants/apiEndpoints";
import { getProfile } from "../../utils/profile";

const ProfileData = async (formData) => {
  const base = getProfile();

  const fullname = formData.fullName.trim() || base.fullName;
  const email = formData.email.trim() || base.email;
  const phone = formData.phone.trim();
  const educationLevel = formData.education;
  const degree = formData.education;
  const gpa = formData.gpa.trim();
  const gradYear = formData.graduationYear;
  const destination = formData.destination || base.destination;
  const priority1 = formData.destination || base.priority1;
  const degreeToStudy = formData.degree;
  const field = formData.field.trim();
  const fieldOfStudy = formData.field.trim();

  const data = {
    basic: {
      fullname: fullname || "",
      email: email || "",
      phonenumber: Number(phone) || 0,
      address: formData.address?.trim() || "",
    },

    academics: {
      education_level: educationLevel || "",
      cgpa_or_percent: gpa || "",
      graduation_year: String(gradYear || ""),
    },

    goals: {
      preferred_destination: destination || "",
      degree: degreeToStudy || "",
      field_of_study: fieldOfStudy || field || "",
      country_priorities: priority1 || "",
    },

    other: {
      test1: formData.test1 || "",
      score1: formData.score1 || "",
      test2: formData.test2 || "",
      score2: formData.score2 || "",
      test3: formData.test3 || "",
      score3: formData.score3 || "",
      scholarship_preference: formData.scholarshipPreference || "",
      post_study_work_preference: formData.postStudyWorkPreference || "",
    },
  };
  try {
    const res = await axios.post(
      "http://localhost:8000/profile/create-new-profile/",
      data,
    );
    console.log(
      "Response from server for profile data: ",
      res.data,
      "\nStatus code: ",
      res.status,
    );
    return res.status;
  } catch (err) {
    console.log("Error: ", err);
  }
};

export default ProfileData;
