import type { LucideIcon } from "lucide-react";
import {
  BarChart3,
  GraduationCap,
  MapPinned,
  Megaphone,
  Search,
  Share2,
} from "lucide-react";

export type ServiceCategory = {
  title: string;
  items: string[];
  icon: LucideIcon;
  accent: string;
};

export const servicesContent = {
  title: "Our Services",
  description:
    "We provide end-to-end political consulting solutions combining strategy, data, and execution to deliver measurable results.",
} as const;

export const serviceCategories: ServiceCategory[] = [
  {
    title: "Research & Survey",
    icon: Search,
    accent: "from-cyan-500/20 to-sky-500/10",
    items: [
      "Household Surveys",
      "Booth-Level Opinion Polls",
      "Observer Reports",
      "Qualitative Research",
    ],
  },
  {
    title: "Data & Analytics",
    icon: BarChart3,
    accent: "from-blue-500/20 to-cyan-500/10",
    items: [
      "Voter Data Analysis",
      "Electoral Analytics",
      "Media Analytics",
      "Worker Engagement Analytics",
    ],
  },
  {
    title: "Campaign Execution",
    icon: MapPinned,
    accent: "from-sky-500/20 to-indigo-500/10",
    items: [
      "Booth Management",
      "House Mapping",
      "Outreach Campaigns",
      "Ground Coordination",
    ],
  },
  {
    title: "Digital Media",
    icon: Share2,
    accent: "from-teal-500/20 to-cyan-500/10",
    items: [
      "Social Media Management",
      "WhatsApp Networks",
      "Chatbots",
      "Influencer Campaigns",
    ],
  },
  {
    title: "Training & Engagement",
    icon: GraduationCap,
    accent: "from-cyan-500/15 to-emerald-500/10",
    items: [
      "Party Worker Training",
      "GOTV Campaign",
      "Door-to-Door Campaigns",
    ],
  },
  {
    title: "Media & Branding",
    icon: Megaphone,
    accent: "from-sky-500/20 to-blue-500/10",
    items: [
      "TV & Print Advertising",
      "Outdoor Branding",
      "Perception Management",
    ],
  },
];
