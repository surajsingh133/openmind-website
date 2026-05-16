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
  const hrEmail = process.env.HR_EMAIL?.trim();

  if (!emailUser || !emailPass || !hrEmail) {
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
