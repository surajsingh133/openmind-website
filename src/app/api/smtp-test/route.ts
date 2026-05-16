import nodemailer from "nodemailer";

export const runtime = "nodejs";

export async function POST() {
  try {
    const user = process.env.EMAIL_USER;
    const pass = process.env.EMAIL_PASS;
    const host = process.env.SMTP_HOST || "smtp.titan.email";
    const port = Number(process.env.SMTP_PORT || 587);
    const to = process.env.EMAIL_TEST_TO || process.env.EMAIL_USER;

    if (!user || !pass) {
      return new Response(
        JSON.stringify({ success: false, message: "EMAIL_USER or EMAIL_PASS not set in environment" }),
        { status: 400, headers: { "Content-Type": "application/json" } },
      );
    }

    const transporter = nodemailer.createTransport({
      host,
      port,
      secure: port === 465,
      auth: { user, pass },
    });

    await transporter.verify();

    await transporter.sendMail({
      from: user,
      to,
      subject: "SMTP test from Open Mind Website",
      text: "This is a test message from the Open Mind Website SMTP test endpoint.",
    });

    return new Response(JSON.stringify({ success: true, message: "Email sent successfully" }), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });
  } catch (error: any) {
    console.error("SMTP test error:", error);
    return new Response(JSON.stringify({ success: false, message: String(error?.message || error) }), {
      status: 500,
      headers: { "Content-Type": "application/json" },
    });
  }
}
