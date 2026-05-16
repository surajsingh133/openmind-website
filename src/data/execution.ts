import type { LucideIcon } from "lucide-react";
import {
  BarChart3,
  ClipboardList,
  Map,
  Megaphone,
  Target,
  UserCheck,
  Users,
} from "lucide-react";

export type ExecutionStep = {
  step: number;
  title: string;
  icon: LucideIcon;
};

export const executionContent = {
  title: "Our Execution Model",
  description:
    "Structured planning and booth-level execution designed for measurable campaign impact.",
} as const;

export const executionSteps: ExecutionStep[] = [
  { step: 1, title: "Profiling", icon: Users },
  { step: 2, title: "Booth Mapping", icon: Map },
  { step: 3, title: "Surveys & Research", icon: ClipboardList },
  { step: 4, title: "Outreach Programs", icon: Megaphone },
  { step: 5, title: "Voter Engagement", icon: UserCheck },
  { step: 6, title: "Monitoring & Analytics", icon: BarChart3 },
  { step: 7, title: "Election Execution", icon: Target },
];
