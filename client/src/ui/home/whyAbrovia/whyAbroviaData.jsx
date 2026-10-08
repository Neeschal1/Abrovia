import {
  BadgeCheck,
  BellRing,
  FileCheck2,
  HeartHandshake,
  ScanSearch,
  Wallet,
} from "lucide-react";
import { unsplash } from "../animations/images";

export const WHY_ABROVIA_FEATURES = [
  {
    icon: BadgeCheck,
    tint: "bg-primarylight text-primary",
    title: "Verified Universities",
    description:
      "Every listing is checked for genuine programs, real costs and working portals — no fake colleges, ever.",
    image: unsplash("photo-1541339907198-e08756dedf3f"),
    span: true,
    stats: [
      { value: "300+", label: "Universities" },
      { value: "40+", label: "Countries" },
      { value: "100%", label: "Verified" },
    ],
  },
  {
    icon: ScanSearch,
    tint: "bg-tertiary text-secondarydark",
    title: "Smart Matching",
    description: "Your GPA, budget and destination become a ranked shortlist in seconds.",
    image: unsplash("photo-1522202176988-66273c2fd55f"),
  },
  {
    icon: Wallet,
    tint: "bg-[#FFF4DF] text-secondarydark",
    title: "Live NPR Pricing",
    description: "Every dollar figure converts to rupees at the live rate. No mental math.",
    image: unsplash("photo-1554224155-6726b3ff858f"),
  },
  {
    icon: FileCheck2,
    tint: "bg-[#E9FAF3] text-success",
    title: "Application Tracking",
    description: "Portal links, deadlines and applied marks — your pipeline in one place.",
    image: unsplash("photo-1454165804606-c3d57bc86b40"),
  },
  {
    icon: BellRing,
    tint: "bg-primarylight text-primary",
    title: "Deadline & Scholarship Alerts",
    description: "Intakes and merit awards surface before they slip away.",
    image: unsplash("photo-1506784983877-45594efa4cbe"),
  },
  {
    icon: HeartHandshake,
    tint: "bg-tertiary text-secondarydark",
    title: "Human Support",
    description: "Real counsellors on WhatsApp when the algorithm isn't enough.",
    image: unsplash("photo-1521791136064-7986c2920216"),
  },
];
