import { siteConfig } from "./site";

export const footerContent = {
  tagline: "Strong Booth. Strong Strategy. Assured Victory.",
  description:
    "Premium political consulting and strategic communications delivering booth-level precision and measurable campaign outcomes.",
  email: "hr@openmindltd.in",
  phone: "+91 8840958775",
  address: {
    line1: "Bishrakh, Gautam Buddha Nagar – 201306",
    line2: "Uttar Pradesh, India",
  },
  copyright: `© ${new Date().getFullYear()} ${siteConfig.shortName}. All rights reserved.`,
} as const;

export const footerNav = [
  { label: "Services", href: "/#capabilities" },
  { label: "Milestones", href: "/#milestones" },
  { label: "Execution Model", href: "/#execution" },
  { label: "Team", href: "/#team" },
  { label: "Resources", href: "/#resources" },
  { label: "Careers", href: "/careers" },
  { label: "Inquiry", href: "/inquiry" },
] as const;

export const footerSocial = [
  { label: "LinkedIn", href: "#" },
  { label: "Twitter", href: "#" },
  { label: "Facebook", href: "#" },
  { label: "YouTube", href: "#" },
] as const;
