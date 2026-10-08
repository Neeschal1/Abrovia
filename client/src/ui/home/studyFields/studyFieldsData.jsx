import {
  BookOpen,
  Briefcase,
  Cog,
  Cpu,
  FlaskConical,
  Palette,
  Stethoscope,
  Users,
} from "lucide-react";
import { FieldofStudy } from "../../../constants/studyFields";

const GROUPS = [
  {
    name: "Computer Science & IT",
    icon: Cpu,
    tint: "bg-primarylight text-primary",
    match: ["computer", "software", "information technology", "information systems", "artificial intelligence", "data science", "cybersecurity", "intelligence and machine learning", "robotics", "blockchain", "cloud computing", "fintech"],
  },
  {
    name: "Engineering",
    icon: Cog,
    tint: "bg-tertiary text-secondarydark",
    match: ["engineering", "aviation", "aeronautical", "automotive", "petroleum", "mining"],
  },
  {
    name: "Business & Management",
    icon: Briefcase,
    tint: "bg-[#FFF4DF] text-secondarydark",
    match: ["business", "finance", "accounting", "marketing", "economics", "entrepreneurship", "management", "human resource", "supply chain", "project management", "hospitality", "hotel", "tourism"],
  },
  {
    name: "Design & Creative",
    icon: Palette,
    tint: "bg-[#F3E8FF] text-purple-700",
    match: ["architecture", "urban planning", "interior design", "graphic design", "fashion design", "industrial design", "fine arts", "animation", "film and media", "culinary arts", "digital media"],
  },
  {
    name: "Science & Research",
    icon: FlaskConical,
    tint: "bg-[#E9FAF3] text-success",
    match: ["mathematics", "statistics", "physics", "chemistry", "biology", "biotechnology", "microbiology", "environmental science", "geology", "astronomy", "environmental studies", "sustainability", "renewable energy", "agriculture", "forestry", "animal science", "food science", "veterinary"],
  },
  {
    name: "Medicine & Health",
    icon: Stethoscope,
    tint: "bg-[#E9FAF3] text-success",
    match: ["medicine", "nursing", "pharmacy", "public health", "dentistry", "physiotherapy", "nutrition", "medical laboratory", "radiology", "health administration", "sports science", "exercise science"],
  },
  {
    name: "Social Sciences",
    icon: Users,
    tint: "bg-primarylight text-primary",
    match: ["psychology", "sociology", "political science", "international relations", "anthropology", "development studies", "social work", "education", "sports management"],
  },
  {
    name: "Law, Humanities & Media",
    icon: BookOpen,
    tint: "bg-tertiary text-secondarydark",
    match: ["law", "criminology", "legal studies", "english", "linguistics", "literature", "history", "philosophy", "religious studies", "journalism", "mass communication", "public relations", "media studies", "library and information science"],
  },
];

export const buildFieldGroups = () =>
  GROUPS.map((group) => ({
    ...group,
    fields: FieldofStudy.filter((field) =>
      group.match.some((keyword) => field.toLowerCase().includes(keyword))
    ),
  })).filter((group) => group.fields.length > 0);
