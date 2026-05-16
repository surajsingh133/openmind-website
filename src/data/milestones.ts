import type { LucideIcon } from "lucide-react";
import { Calendar, Landmark, MapPin, Vote } from "lucide-react";

export type MilestoneStat = {
  label: string;
  value: number;
  suffix: string;
  prefix?: string;
  icon: LucideIcon;
};

export const milestonesContent = {
  title: "Our Milestones",
  description: "India's Fast-Growing Political Strategy Organization",
} as const;

export const milestoneStats: MilestoneStat[] = [
  {
    label: "Polling Booths Covered",
    value: 100000,
    suffix: "+",
    icon: MapPin,
  },
  {
    label: "Assemblies Covered",
    value: 370,
    suffix: "+",
    icon: Vote,
  },
  {
    label: "States Worked In",
    value: 11,
    suffix: "+",
    icon: Landmark,
  },
  {
    label: "Years Experience",
    value: 7,
    suffix: "+",
    icon: Calendar,
  },
];
