import nodemailer from "nodemailer";
import type { CareerFormInput, InquiryFormInput } from "@/lib/validation";
import { getMailEnv } from "@/lib/env";

function createTransporter() {
  const env = getMailEnv();
  if (!env) {
    throw new Error("Email is not configured. Set EMAIL_USER, EMAIL_PASS, and HR_EMAIL.");
  }

  return {
    env,
    transporter: nodemailer.createTransport({
      host: env.smtpHost,
      port: env.smtpPort,
      secure: env.smtpPort === 465,
      auth: {
        user: env.emailUser,
        pass: env.emailPass,
      },
    }),
  };
}

export async function sendCareerApplicationEmail(
  data: CareerFormInput,
  resume: File,
) {
  const { env, transporter } = createTransporter();
  const buffer = Buffer.from(await resume.arrayBuffer());

  await transporter.sendMail({
    from: `"Open Mind Careers" <${env.emailUser}>`,
    to: env.hrEmail,
    replyTo: data.email,
    subject: `Career Application: ${data.position} — ${data.fullName}`,
    html: `
      <h2>New Career Application</h2>
      <p><strong>Full Name:</strong> ${escapeHtml(data.fullName)}</p>
      <p><strong>Email:</strong> ${escapeHtml(data.email)}</p>
      <p><strong>Phone:</strong> ${escapeHtml(data.phone)}</p>
      <p><strong>Position Applied For:</strong> ${escapeHtml(data.position)}</p>
      <p><em>Resume attached.</em></p>
    `,
    attachments: [
      {
        filename: resume.name,
        content: buffer,
        contentType: resume.type || undefined,
      },
    ],
  });
}

export async function sendInquiryEmail(data: InquiryFormInput) {
  const { env, transporter } = createTransporter();

  await transporter.sendMail({
    from: `"Open Mind Inquiry" <${env.emailUser}>`,
    to: env.hrEmail,
    replyTo: data.email,
    subject: `New Inquiry: ${data.organization} (${data.state})`,
    html: `
      <h2>New Client Inquiry</h2>
      <p><strong>Full Name:</strong> ${escapeHtml(data.fullName)}</p>
      <p><strong>Organization:</strong> ${escapeHtml(data.organization)}</p>
      <p><strong>State:</strong> ${escapeHtml(data.state)}</p>
      <p><strong>Email:</strong> ${escapeHtml(data.email)}</p>
      <p><strong>Phone:</strong> ${escapeHtml(data.phone)}</p>
      <hr />
      <p><strong>Requirement Details:</strong></p>
      <p>${escapeHtml(data.requirementDetails).replace(/\n/g, "<br />")}</p>
    `,
  });
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}
