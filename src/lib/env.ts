export type MailEnv = {
  emailUser: string;
  emailPass: string;
  hrEmail: string;
  smtpHost: string;
  smtpPort: number;
};

export function getMailEnv(): MailEnv | null {
  const emailUser = process.env.EMAIL_USER?.trim();
  const emailPass = process.env.EMAIL_PASS?.trim();
  // default HR email to hr@openmindltd.in if not provided
  const hrEmail = process.env.HR_EMAIL?.trim() || "hr@openmindltd.in";

  if (!emailUser || !emailPass) {
    return null;
  }

  return {
    emailUser,
    emailPass,
    hrEmail,
    smtpHost: process.env.SMTP_HOST?.trim() || "smtp.gmail.com",
    smtpPort: Number(process.env.SMTP_PORT || 587),
  };
}
