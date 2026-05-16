export type FieldErrors = Record<string, string>;

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_REGEX = /^[+]?[\d\s()-]{10,15}$/;

export const RESUME_MAX_BYTES = 5 * 1024 * 1024;

export const RESUME_ALLOWED_TYPES = new Set([
  "application/pdf",
  "application/msword",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
]);

export const RESUME_ALLOWED_EXTENSIONS = [".pdf", ".doc", ".docx"] as const;

export function isValidEmail(value: string): boolean {
  return EMAIL_REGEX.test(value.trim());
}

export function isValidPhone(value: string): boolean {
  return PHONE_REGEX.test(value.trim());
}

export function isNonEmpty(value: string, minLength = 2): boolean {
  return value.trim().length >= minLength;
}

export function getResumeExtension(filename: string): string {
  const lower = filename.toLowerCase();
  const match = RESUME_ALLOWED_EXTENSIONS.find((ext) => lower.endsWith(ext));
  return match ?? "";
}

export function validateResumeFile(file: File | null): string | null {
  if (!file || file.size === 0) {
    return "Resume is required.";
  }

  if (file.size > RESUME_MAX_BYTES) {
    return "Resume must be 5MB or smaller.";
  }

  const extension = getResumeExtension(file.name);
  if (!extension) {
    return "Resume must be a PDF, DOC, or DOCX file.";
  }

  if (file.type && !RESUME_ALLOWED_TYPES.has(file.type)) {
    // Some browsers omit MIME type; extension check is the fallback.
    if (!extension) {
      return "Invalid resume file type.";
    }
  }

  return null;
}

export type CareerFormInput = {
  fullName: string;
  email: string;
  phone: string;
  position: string;
};

export function validateCareerForm(
  data: CareerFormInput,
  resume: File | null,
): FieldErrors {
  const errors: FieldErrors = {};

  if (!isNonEmpty(data.fullName)) {
    errors.fullName = "Full name is required.";
  }

  if (!isValidEmail(data.email)) {
    errors.email = "Enter a valid email address.";
  }

  if (!isValidPhone(data.phone)) {
    errors.phone = "Enter a valid phone number.";
  }

  if (!isNonEmpty(data.position)) {
    errors.position = "Position applied for is required.";
  }

  const resumeError = validateResumeFile(resume);
  if (resumeError) {
    errors.resume = resumeError;
  }

  return errors;
}

export type InquiryFormInput = {
  fullName: string;
  organization: string;
  state: string;
  email: string;
  phone: string;
  requirementDetails: string;
};

export function validateInquiryForm(data: InquiryFormInput): FieldErrors {
  const errors: FieldErrors = {};

  if (!isNonEmpty(data.fullName)) {
    errors.fullName = "Full name is required.";
  }

  if (!isNonEmpty(data.organization)) {
    errors.organization = "Organization is required.";
  }

  if (!isNonEmpty(data.state)) {
    errors.state = "State is required.";
  }

  if (!isValidEmail(data.email)) {
    errors.email = "Enter a valid email address.";
  }

  if (!isValidPhone(data.phone)) {
    errors.phone = "Enter a valid phone number.";
  }

  if (!isNonEmpty(data.requirementDetails, 20)) {
    errors.requirementDetails =
      "Please provide requirement details (at least 20 characters).";
  }

  return errors;
}

export function hasFieldErrors(errors: FieldErrors): boolean {
  return Object.keys(errors).length > 0;
}
