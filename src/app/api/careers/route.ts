import { getMailEnv } from "@/lib/env";
import { sendCareerApplicationEmail } from "@/lib/mail";
import { jsonError, jsonSuccess } from "@/lib/api-response";
import {
  hasFieldErrors,
  validateCareerForm,
  type CareerFormInput,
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

    const formData = await request.formData();

    const data: CareerFormInput = {
      fullName: String(formData.get("fullName") ?? ""),
      email: String(formData.get("email") ?? ""),
      phone: String(formData.get("phone") ?? ""),
      position: String(formData.get("position") ?? ""),
    };

    const resumeEntry = formData.get("resume");
    const resume =
      resumeEntry instanceof File && resumeEntry.size > 0 ? resumeEntry : null;

    const errors = validateCareerForm(data, resume);
    if (hasFieldErrors(errors)) {
      return jsonError("Please correct the errors below.", 400, errors);
    }

    await sendCareerApplicationEmail(data, resume!);

    return jsonSuccess(
      "Your application has been submitted successfully. Our HR team will contact you soon.",
    );
  } catch (error) {
    console.error("[careers]", error);
    return jsonError(
      "Unable to submit your application right now. Please try again later.",
      500,
    );
  }
}
