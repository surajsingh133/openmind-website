export type TeamMember = {
  name: string;
  role: string;
  initials: string;
};

export const teamContent = {
  title: "Our Team",
  description:
    "A strong combination of strategy, operations, digital execution, and grassroots coordination.",
} as const;

export const teamMembers: TeamMember[] = [
  { name: "Vishal Singh", role: "Founder & Director", initials: "VS" },
  { name: "Rajan Singh", role: "Operations Head", initials: "RS" },
  { name: "Ajeet Singh", role: "Campaign Manager", initials: "AS" },
  { name: "Suraj Singh", role: "IT Cell Officer", initials: "SP" },
  { name: "Mohammad Bilal", role: "Social Media Specialist", initials: "MB" },
  { name: "Dr. Aryan Singh", role: "Ground Specialist", initials: "AR" },
  { name: "Rahul", role: "Ground Specialist", initials: "RA" },
  { name: "Satya Singh", role: "Ground Specialist", initials: "AJ" },
  { name: "Himanshu", role: "Ground Specialist", initials: "HI" },
  { name: "Abhishek", role: "Ground Specialist", initials: "AB" },
];
