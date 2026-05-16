import { getMailEnv } from "@/lib/env";
import { sendInquiryEmail } from "@/lib/mail";
import { jsonError, jsonSuccess } from "@/lib/api-response";
import {
  hasFieldErrors,
  validateInquiryForm,
  type InquiryFormInput,
} from "@/lib/validation";

export const runtime = "nodejs";

export async function POST(request: Request) {
  try {
    if (!getMailEnv()) {
      return jsonError(
        "Email service is not configured. Please try again later.",
        503,
      );
    }

    const body = (await request.json()) as Partial<InquiryFormInput>;

    const data: InquiryFormInput = {
      fullName: String(body.fullName ?? ""),
      organization: String(body.organization ?? ""),
      state: String(body.state ?? ""),
      email: String(body.email ?? ""),
      phone: String(body.phone ?? ""),
      requirementDetails: String(body.requirementDetails ?? ""),
    };

    const errors = validateInquiryForm(data);
    if (hasFieldErrors(errors)) {
      return jsonError("Please correct the errors below.", 400, errors);
    }

    await sendInquiryEmail(data);

    return jsonSuccess(
      "Your inquiry has been submitted successfully. We will get back to you shortly.",
    );
  } catch (error) {
    console.error("[inquiry]", error);
    return jsonError(
      "Unable to submit your inquiry right now. Please try again later.",
      500,
    );
  }
}
