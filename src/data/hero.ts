import type { LucideIcon } from "lucide-react";
import { BarChart3, MapPin, Users, Vote } from "lucide-react";

export const heroContent = {
  eyebrow: "Political Intelligence & Strategy",
  headline: "Win elections with",
  headlineAccent: "strategic precision",
  description:
    "Enterprise-grade campaign intelligence, booth-level analytics, and execution frameworks trusted across India's most competitive constituencies.",
  primaryCta: "Start a consultation",
  secondaryCta: "Explore capabilities",
} as const;

export type HeroStat = {
  label: string;
  value: number;
  suffix: string;
  prefix?: string;
  icon: LucideIcon;
};

export const heroStats: HeroStat[] = [
  {
    label: "Booths",
    value: 100000,
    suffix: "+",
    icon: MapPin,
  },
  {
    label: "Assemblies",
    value: 740,
    suffix: "+",
    icon: Vote,
  },
  {
    label: "States",
    value: 12,
    suffix: "+",
    icon: BarChart3,
  },
  {
    label: "Voters",
    value: 80,
    suffix: "M+",
    icon: Users,
  },
];

export const dashboardMetrics = [
  { label: "Campaign reach", value: 94, trend: "+12%" },
  { label: "Booth coverage", value: 87, trend: "+8%" },
  { label: "Voter sentiment", value: 76, trend: "+5%" },
] as const;
