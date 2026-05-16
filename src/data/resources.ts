export type ResourceDocument = {
  id: string;
  title: string;
  description: string;
  /** Replace with real PDF path in /public/documents/ */
  href: string;
  fileName: string;
};

export const resourcesContent = {
  title: "Resources & Proposals",
  description:
    "Access company profiles, proposals, and campaign execution documents.",
} as const;

export const resourceDocuments: ResourceDocument[] = [
  {
    id: "company-profile",
    title: "Company Profile",
    description:
      "Overview of Open Mind Communications, capabilities, and electoral expertise.",
    href: "/documents/placeholder-company-profile.pdf",
    fileName: "openmind-company-profile.pdf",
  },
  {
    id: "campaign-proposal",
    title: "Political Campaign Proposal",
    description:
      "End-to-end campaign framework covering research, strategy, and execution.",
    href: "/documents/Common-Proposal.pdf",
    fileName: "Common-Proposal.pdf",
  },
  {
    id: "booth-framework",
    title: "Booth Management Framework",
    description:
      "Booth-level operations, mapping methodology, and ground coordination model.",
    href: "/documents/placeholder-booth-framework.pdf",
    fileName: "openmind-booth-framework.pdf",
  },
  {
    id: "digital-strategy",
    title: "Digital Campaign Strategy",
    description:
      "Social, WhatsApp, and influencer-led digital engagement playbooks.",
    href: "/documents/placeholder-digital-strategy.pdf",
    fileName: "openmind-digital-strategy.pdf",
  },
];
