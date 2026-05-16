import nodemailer from "nodemailer";
import fs from "fs";
import path from "path";
import type { CareerFormInput, InquiryFormInput } from "@/lib/validation";
import { getMailEnv } from "@/lib/env";

function ensureTmpDir() {
  const dir = path.join(process.cwd(), "tmp", "emails");
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
  return dir;
}

function createTransporter() {
  const env = getMailEnv();
  if (!env) {
    return { env: null as any, transporter: null as any };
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

const HR_EMAIL = "hr@openmindltd.in";

async function saveEmailToDisk(payload: { to: string; subject: string; from: string; replyTo?: string; html: string; attachments?: { filename: string; contentPath: string }[] }) {
  try {
    const dir = ensureTmpDir();
    const ts = Date.now();
    const filePath = path.join(dir, `email-${ts}.json`);
    fs.writeFileSync(filePath, JSON.stringify(payload, null, 2), "utf-8");
    return filePath;
  } catch (e) {
    console.error("Failed to save email to disk:", e);
    return null;
  }
}

export async function sendCareerApplicationEmail(
  data: CareerFormInput,
  resume: File,
) {
  const { env, transporter } = createTransporter();
  const buffer = Buffer.from(await resume.arrayBuffer());

  const mailPayload = {
    from: `"Open Mind Careers" <${env?.emailUser ?? "no-reply@example.com"}>`,
    to: HR_EMAIL,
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
  };

  if (transporter) {
    await transporter.sendMail({
      ...mailPayload,
      attachments: [
        {
          filename: resume.name,
          content: buffer,
          contentType: resume.type || undefined,
        },
      ],
    });
    return;
  }

  // Fallback: save email and attachment to tmp/emails
  const dir = ensureTmpDir();
  const resumePath = path.join(dir, `${Date.now()}-${resume.name}`);
  fs.writeFileSync(resumePath, buffer);
  await saveEmailToDisk({
    to: HR_EMAIL,
    subject: mailPayload.subject,
    from: mailPayload.from,
    replyTo: mailPayload.replyTo,
    html: mailPayload.html,
    attachments: [{ filename: resume.name, contentPath: resumePath }],
  });
}

export async function sendInquiryEmail(data: InquiryFormInput, attachments?: { filename: string; content: Buffer; contentType?: string }[]) {
  const { env, transporter } = createTransporter();

  const mailPayload = {
    from: `"Open Mind Inquiry" <${env?.emailUser ?? "no-reply@example.com"}>`,
    to: HR_EMAIL,
    replyTo: data.email,
    subject: `New Inquiry: ${data.organization || "(no org)"} — ${data.fullName}`,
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
  };

  if (transporter) {
    await transporter.sendMail({
      ...mailPayload,
      attachments: attachments ?? [],
    });
    return;
  }

  // Fallback: save attachments to disk and write email payload
  const savedAttachments = [] as { filename: string; contentPath: string }[];
  if (attachments && attachments.length) {
    const dir = ensureTmpDir();
    for (const at of attachments) {
      const filePath = path.join(dir, `${Date.now()}-${at.filename}`);
      fs.writeFileSync(filePath, at.content);
      savedAttachments.push({ filename: at.filename, contentPath: filePath });
    }
  }

  await saveEmailToDisk({
    to: HR_EMAIL,
    subject: mailPayload.subject,
    from: mailPayload.from,
    replyTo: mailPayload.replyTo,
    html: mailPayload.html,
    attachments: savedAttachments,
  });
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}
