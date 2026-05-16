"use client";

import { useRef, useState } from "react";
import { motion } from "framer-motion";
import { Upload } from "lucide-react";
import type { ApiError, ApiSuccess } from "@/lib/api-response";
import { careerPositions } from "@/data/careers";
import { RESUME_ALLOWED_EXTENSIONS } from "@/lib/validation";
import { cn } from "@/lib/utils";
import { FormAlert } from "./FormAlert";
import { FormField } from "./FormField";
import { SubmitButton } from "./SubmitButton";

type FormStatus = "idle" | "loading" | "success" | "error";

const acceptTypes = RESUME_ALLOWED_EXTENSIONS.join(",");

export function CareerForm() {
  const formRef = useRef<HTMLFormElement>(null);
  const [status, setStatus] = useState<FormStatus>("idle");
  const [message, setMessage] = useState("");
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [fileName, setFileName] = useState("");

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("loading");
    setMessage("");
    setFieldErrors({});

    const form = event.currentTarget;
    const formData = new FormData(form);

    try {
      const response = await fetch("/api/careers", {
        method: "POST",
        body: formData,
      });

      const result = (await response.json()) as ApiSuccess | ApiError;

      if (!response.ok || !result.success) {
        const errorResult = result as ApiError;
        setStatus("error");
        setMessage(errorResult.message ?? "Submission failed.");
        if (errorResult.errors) {
          setFieldErrors(errorResult.errors);
        }
        return;
      }

      setStatus("success");
      setMessage(result.message);
      form.reset();
      setFileName("");
    } catch {
      setStatus("error");
      setMessage("Network error. Please check your connection and try again.");
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="glass-surface rounded-2xl border border-white/70 p-6 shadow-premium-lg sm:p-8"
    >
      <h3 className="text-xl font-semibold text-navy sm:text-2xl">
        Apply Now
      </h3>
      <p className="mt-2 text-sm text-foreground-muted">
        Upload your resume (PDF, DOC, or DOCX — max 5MB).
      </p>

      {status === "success" && (
        <div className="mt-6">
          <FormAlert type="success" message={message} />
        </div>
      )}

      {status === "error" && message && (
        <motion.div className="mt-6">
          <FormAlert type="error" message={message} />
        </motion.div>
      )}

      <form
        ref={formRef}
        onSubmit={handleSubmit}
        className="mt-8 space-y-5"
        noValidate
      >
        <div className="grid gap-5 sm:grid-cols-2">
          <FormField id="fullName" label="Full Name" error={fieldErrors.fullName}>
            <input
              id="fullName"
              name="fullName"
              type="text"
              autoComplete="name"
              className={cn("form-input", fieldErrors.fullName && "form-input-error")}
              placeholder="Your full name"
              disabled={status === "loading"}
            />
          </FormField>

          <FormField id="email" label="Email" error={fieldErrors.email}>
            <input
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              className={cn("form-input", fieldErrors.email && "form-input-error")}
              placeholder="you@example.com"
              disabled={status === "loading"}
            />
          </FormField>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <FormField id="phone" label="Phone Number" error={fieldErrors.phone}>
            <input
              id="phone"
              name="phone"
              type="tel"
              autoComplete="tel"
              className={cn("form-input", fieldErrors.phone && "form-input-error")}
              placeholder="+91 98765 43210"
              disabled={status === "loading"}
            />
          </FormField>

          <FormField
            id="position"
            label="Position Applied For"
            error={fieldErrors.position}
          >
            <select
              id="position"
              name="position"
              defaultValue=""
              className={cn(
                "form-input appearance-none",
                fieldErrors.position && "form-input-error",
              )}
              disabled={status === "loading"}
            >
              <option value="" disabled>
                Select a position
              </option>
              {careerPositions.map((position) => (
                <option key={position} value={position}>
                  {position}
                </option>
              ))}
            </select>
          </FormField>
        </div>

        <FormField id="resume" label="Resume Upload" error={fieldErrors.resume}>
          <label
            htmlFor="resume"
            className={cn(
              "flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-slate-200/90 bg-white/50 px-4 py-8 transition-colors",
              "hover:border-cyan-500/40 hover:bg-cyan-50/30",
              fieldErrors.resume && "border-red-300 bg-red-50/30",
              status === "loading" && "pointer-events-none opacity-60",
            )}
          >
            <Upload className="mb-2 h-8 w-8 text-accent-strong" />
            <span className="text-sm font-medium text-navy">
              {fileName || "Click to upload resume"}
            </span>
            <span className="mt-1 text-xs text-foreground-subtle">
              PDF, DOC, DOCX — up to 5MB
            </span>
            <input
              id="resume"
              name="resume"
              type="file"
              accept={acceptTypes}
              className="sr-only"
              disabled={status === "loading"}
              onChange={(e) => {
                const file = e.target.files?.[0];
                setFileName(file?.name ?? "");
              }}
            />
          </label>
        </FormField>

        <div className="pt-2">
          <SubmitButton isLoading={status === "loading"}>
            Submit Application
          </SubmitButton>
        </div>
      </form>
    </motion.div>
  );
}
